import { readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { parseSync } from "vite";

interface Example {
  name: string;
  code: string;
}
interface Node {
  type: string;
  start: number;
  end: number;
  [key: string]: unknown;
}
interface Import {
  name: string;
  local: string;
  from: string;
  isType: boolean;
}

/** Our pictures are drawn in code. An app has files. */
const pictures: Record<string, string> = {
  photo: 'const photo = "/photo.jpg";',
  pictures: 'const pictures = { Sunset: "/sunset.jpg", Night: "/night.jpg" };',
};

const isNode = (value: unknown): value is Node => typeof value === "object" && value !== null && typeof (value as Node).type === "string";

/** Every name the code uses. Not the names of props, or of what is in an object. */
function namesIn(node: unknown, found = new Set<string>()): Set<string> {
  if (Array.isArray(node)) for (const child of node) namesIn(child, found);
  if (!isNode(node)) return found;
  if (node.type === "Identifier" || node.type === "JSXIdentifier") found.add(node.name as string);
  const isPlain = !node.computed && !node.shorthand;
  for (const [key, child] of Object.entries(node)) {
    if (node.type === "JSXAttribute" && key === "name") continue;
    if (isPlain && ((key === "property" && node.type.endsWith("MemberExpression")) || (key === "key" && /Property/.test(node.type)))) continue;
    namesIn(child, found);
  }
  return found;
}

/** A piece of code as its imports, and everything else at its top. */
function read(code: string) {
  const imports: Import[] = [];
  const statements: { names: string[]; uses: Set<string>; text: string; isExported: boolean }[] = [];
  const body = parseSync("code.tsx", code).program.body as unknown as Node[];
  for (const [i, node] of body.entries()) {
    if (node.type === "ImportDeclaration") {
      const from = (node.source as { value: string }).value;
      for (const s of node.specifiers as (Node & { local: { name: string }; imported?: { name: string }; importKind?: string })[])
        imports.push({ name: s.imported?.name ?? "default", local: s.local.name, from, isType: node.importKind === "type" || s.importKind === "type" });
      continue;
    }
    const made = (node.type === "ExportNamedDeclaration" ? node.declaration : node) as
      | (Node & { id?: { name: string }; declarations?: { id: { name: string } }[] })
      | null;
    // With the comment above it, which starts where the one before ends.
    const text = code.slice(body[i - 1]?.end ?? 0, node.end).trim();
    statements.push({
      names: made?.id ? [made.id.name] : (made?.declarations ?? []).map((d) => d.id.name),
      uses: namesIn(node),
      text,
      isExported: node.type.startsWith("Export"),
    });
  }
  return { imports, statements };
}

const importLines = (imports: Import[]) => {
  return [...new Set(imports.map((i) => i.from))]
    .map((from) => {
      const all = imports.filter((i) => i.from === from);
      const names = [...new Set(all.map((i) => `${i.isType ? "type " : ""}${i.name}${i.local === i.name ? "" : ` as ${i.local}`}`))].sort((a, b) =>
        a.replace("type ", "").localeCompare(b.replace("type ", "")),
      );
      return `import { ${names.join(", ")} } from "${from}";`;
    })
    .join("\n");
};

/** The name of an example, such as `button/pending`, from where it is: `src/Button/examples/pending`, or `patterns/form`. */
function nameOf(file: string, from: string) {
  const path = join(dirname(file), from).replaceAll("\\", "/");
  const [, component, example] = /\/src\/(\w+)\/examples\/(.+)$/.exec(path) ?? [];
  return component ? `${component.replace(/(?<=.)[A-Z]/g, "-$&").toLowerCase()}/${example}` : `patterns/${basename(path)}`;
}

/**
 * What an app can copy to get a story, whole: the examples it shows as they are in their files, and whatever
 * else it needs. Storybook puts the import of the component itself above it, so that one is left out.
 */
export function codeFor(file: string, snippet: string, component: string, examples: Example[]): string {
  const story = read(readFileSync(file, "utf8").replaceAll("\r\n", "\n"));
  const own = snippet.replace(/\bfn\(\)/g, "() => {}");
  const used = namesIn(parseSync("code.tsx", own).program);

  // What it takes from its own file, and what that takes.
  const helpers = new Set<(typeof story.statements)[number]>();
  for (let before = -1; before < helpers.size;) {
    before = helpers.size;
    for (const s of story.statements)
      if (!s.isExported && s.names.some((name) => used.has(name))) {
        helpers.add(s);
        for (const name of s.uses) used.add(name);
      }
  }
  const needed = story.imports.filter((i) => used.has(i.local));
  const shown = needed
    .filter((i) => /\/(examples|patterns)\//.test(i.from))
    .map((i) => {
      const name = nameOf(file, i.from);
      return read(examples.find((e) => e.name === name)!.code);
    });
  const fromPackages = needed.filter((i) => !i.from.startsWith("."));
  // `<ProjectTabs />` adds nothing to the example. `<StartTime isDisabled />` says what this story is about.
  const isOnlyExamples = shown.length > 0 && !fromPackages.some((i) => i.from === "@parfait-ui/react") && !/<[A-Z]\w* \w/.test(own);

  const imports = [...shown.flatMap((e) => e.imports), ...(isOnlyExamples ? [] : fromPackages)].filter(
    (i) => !(i.from === "@parfait-ui/react" && i.name === component),
  );
  const code = [
    ...new Set(shown.flatMap((e) => e.statements.map((s) => s.text))),
    ...(isOnlyExamples
      ? []
      : [
          ...needed.flatMap((i) => (i.from.startsWith(".") ? (pictures[i.name] ?? []) : [])),
          ...story.statements.filter((s) => helpers.has(s)).map((s) => s.text.replace(/data:image\/[^"]+/g, "/photo.jpg")),
          own,
        ]),
  ];
  return [...(imports.length ? [importLines(imports)] : []), ...code].join("\n\n");
}
