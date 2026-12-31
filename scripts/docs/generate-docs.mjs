// Builds the agent docs from the component source, so they can't drift from the code:
//   packages/react/docs/   Markdown that ships in the package, data.json, and for search:
//                          metadata/ (a file for each component) and chunks.jsonl (small pieces)
//                          decisions.json. And code.json, for Storybook's pages: without what those import themselves
//   packages/mcp/data.json the same data, bundled as the lookup server's fallback
import { isOff, usual } from "./usual-props.mjs";
import { holding, usualSlots, wholeMetadata } from "./whole-metadata.mjs";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { brandInfo, component as follows, componentSizes, defaultBrand, densities, screens, tokens, vars } from "../../packages/tokens/dist/index.js";
import { cssName, measured, notes, purposes, tiers } from "./design-tokens.mjs";
import { elementsIn, sourcesIn } from "./jsx.mjs";
import { jsonSchema, schema } from "./metadata-schema.mjs";
import ts from "typescript-api"; // TypeScript 6: version 7 has no stable API for reading types yet.

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const pkg = join(root, "packages/react");
const out = join(pkg, "docs");
const read = (...p) => readFileSync(join(...p), "utf8");
const kebab = (s) => s.replace(/[A-Z]/g, (c, i) => (i ? "-" : "") + c.toLowerCase());

// --- Read the types -------------------------------------------------------

const config = ts.parseJsonConfigFileContent(ts.readConfigFile(join(pkg, "tsconfig.json"), ts.sys.readFile).config, ts.sys, pkg);
const program = ts.createProgram(config.fileNames, { ...config.options, noEmit: true });
const checker = program.getTypeChecker();
const index = program.getSourceFile(join(pkg, "src/index.ts").replaceAll("\\", "/"));

/** Worth listing by name only: everything takes these, or few people need them. */
const byName = /^(ref|id|className|style|slot|aria-(describedby|labelledby)|on(Focus|Blur|KeyDown|KeyUp|PressStart|PressEnd|HoverStart|HoverEnd|FocusChange))$/;
/** Left out: generic HTML attributes and React Aria internals. TypeScript still knows them. */
const skip =
  /^(aria-(?!label$)|data-|form|on(?!Press$|Change$|OpenChange$)|prevent|allowsPress|exclude|dir$|lang$|translate$|inert$|hidden$|render$|elementType$|auto(Correct|Save|Capitalize)|enterKeyHint|spellCheck|escapeKeyBehavior|validationBehavior|clipPath|inputMode|suppress|download|ping|referrerPolicy|hrefLang|routerOptions|rel$)/;
/** Shared by every component, so described once here. */
const plain = {
  children: ["ReactNode", ""],
  "aria-label": ["string", "Names it for screen readers when there is no visible text."],
};

const docText = (s) => ts.displayPartsToString(s.getDocumentationComment(checker)).trim();

const print = (t) =>
  checker.typeToString(t, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType).replaceAll("'", '"');

function typeText(t) {
  // A name such as `Density` tells a reader nothing. Show the choices.
  if (t.aliasSymbol && t.isUnion() && t.types.every((m) => m.isStringLiteral())) return t.types.map(print).join(" | ");
  // The same for a name for a list, such as `MenuItems`.
  if (t.aliasSymbol && checker.isArrayType(t))
    return checker.typeToString(t, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias).replaceAll("'", '"');
  // Spelled out, this is ten types long.
  if (print(t).includes("ReactPortal")) return "ReactNode";
  // A value that can differ per screen: list the options once, not again for every screen size.
  const isPerScreen = (m) => m.getProperty?.("base") && m.getProperty("lg");
  if (!t.isUnion() || !t.types.some(isPerScreen)) return print(t);
  const options = t.types.filter((m) => !isPerScreen(m)).map(print);
  if (options.every((o) => !isNaN(o))) options.sort((a, b) => a - b);
  return `${options.join(" | ")}, or { base, sm, md, lg } of these`;
}

function propsOf(type) {
  const props = {},
    also = [];
  for (const p of type.getProperties()) {
    // One stands for all the state props. The guide "States" lists the others.
    if (p.name.startsWith("_") && p.name !== "_hover") continue;
    const decl = p.declarations?.[0];
    const file = decl?.getSourceFile().fileName ?? "";
    const own = file.includes("/packages/");
    if (!own || p.name === "ref") {
      if (byName.test(p.name)) {
        also.push(p.name);
        continue;
      }
      if (skip.test(p.name)) continue;
      if (file.includes("@types/react") && !["children", "placeholder", "autoComplete", "level"].includes(p.name)) continue;
      if (plain[p.name]) {
        const [type, description] = plain[p.name];
        props[p.name] = { type, description };
        continue;
      }
    }
    let t = checker.getTypeOfSymbolAtLocation(p, index);
    const required = !(p.flags & ts.SymbolFlags.Optional);
    if (!required) t = checker.getNonNullableType(t);
    const tag = p.getJsDocTags(checker).find((x) => x.name === "default");
    props[p.name] = {
      type: typeText(t),
      ...(required && { required }),
      ...(tag && { default: ts.displayPartsToString(tag.text).trim().replaceAll("'", '"') }),
      description: docText(p)
        .replace(/\s*\n\s*/g, " ")
        .replace(/ ?See \[MDN\]\([^)]*\)\.?/g, "")
        .trim(),
      ...(own && { own }),
    };
  }
  const order = Object.entries(props).sort(([a, x], [b, y]) => (y.own ? 1 : 0) - (x.own ? 1 : 0) || a.localeCompare(b));
  return { props: Object.fromEntries(order), also: also.sort() };
}

/** The objects a component's own props take, such as one option of a `Select`, and the objects in those. */
function shapesIn(type, found = new Map()) {
  const look = (t) => {
    if (t.isUnion()) return t.types.forEach(look);
    if (checker.isArrayType(t)) return checker.getTypeArguments(t).forEach(look);
    const symbol = t.symbol;
    const decl = symbol?.declarations?.[0];
    if (!decl || !ts.isInterfaceDeclaration(decl) || !decl.getSourceFile().fileName.includes("/packages/react/src/") || found.has(symbol.name)) return;
    const description = docText(symbol);
    if (!description) throw new Error(`${symbol.name} needs a doc comment`);
    found.set(symbol.name, undefined); // Holds its place, and stops one that contains itself.
    found.set(symbol.name, { name: symbol.name, description, ...propsOf(t) });
    shapesIn(t, found);
  };
  for (const p of type.getProperties())
    if (p.declarations?.[0]?.getSourceFile().fileName.includes("/packages/react/src/")) look(checker.getTypeOfSymbolAtLocation(p, index));
  return found;
}

function part(name, type) {
  const sig = type.getCallSignatures()[0];
  if (!sig) return;
  const param = sig.getParameters()[0];
  return {
    name,
    description: docText(sig),
    ...(param ? propsOf(checker.getTypeOfSymbolAtLocation(param, index)) : { props: {}, also: [] }),
  };
}

/** What is in a folder to copy. Its names start with whose it is. */
function examplesIn(folder, owner) {
  return readdirSync(join(pkg, folder))
    .sort()
    .map((file) => {
      const src = read(pkg, folder, file).replaceAll("\r\n", "\n");
      const [, title] = /^\/\*\* (.+?) \*\/\n/.exec(src) ?? [];
      if (!title) throw new Error(`${folder}/${file} must start with a /** title */ comment`);
      return { name: `${owner}/${file.replace(/\.tsx$/, "")}`, title, code: src.slice(src.indexOf("\n") + 1).trim() };
    });
}

/** What each component is for. Storybook uses the same groups, and a test keeps them equal. */
const groups = JSON.parse(read(pkg, "groups.json"));
const groupOf = (name) => {
  const group = Object.keys(groups).find((g) => groups[g].includes(name));
  if (!group) throw new Error(`Put ${name} in a group in packages/react/groups.json`);
  return group;
};

const components = [];
for (let symbol of checker.getExportsOfModule(checker.getSymbolAtLocation(index))) {
  if (symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
  if (!(symbol.flags & ts.SymbolFlags.Value) || !/^[A-Z]/.test(symbol.name)) continue;
  const type = checker.getTypeOfSymbolAtLocation(symbol, index);
  const main = part(symbol.name, type);
  if (!main?.description) throw new Error(`${symbol.name} needs a doc comment`);
  const parts = type
    .getProperties()
    .filter((p) => /^[A-Z]/.test(p.name))
    .map((p) => part(`${symbol.name}.${p.name}`, checker.getTypeOfSymbolAtLocation(p, index)));
  for (const p of parts) if (!p.description) throw new Error(`${p.name} needs a doc comment`);
  const param = type.getCallSignatures()[0].getParameters()[0];
  const shapes = param ? [...shapesIn(checker.getTypeOfSymbolAtLocation(param, index)).values()] : [];
  components.push({
    name: symbol.name,
    group: groupOf(symbol.name),
    parts: [main, ...parts],
    shapes,
    examples: examplesIn(`src/${symbol.name}/examples`, kebab(symbol.name)),
  });
}
// Every prop says what it is for.
const unexplained = new Set();
for (const p of components.flatMap((c) => [...c.parts, ...c.shapes]))
  for (const [name, prop] of Object.entries(p.props)) {
    if (!(prop.description ||= usual(p.name, name) ?? "")) unexplained.add(`${p.name}.${name}`);
    if (isOff(name, prop)) prop.default = "false";
  }
// Everything that draws something can be found in a test.
const drawsNothing = /^Provider$|\.Trigger$/;
const unfindable = components
  .flatMap((c) => c.parts)
  .filter((p) => !drawsNothing.test(p.name) && !p.props["data-testid"])
  .map((p) => p.name);
if (unfindable.length) throw new Error(`Let these take a \`data-testid\`, with \`TestId\` from packages/react/src/shared.ts: ${unfindable.join(", ")}`);
if (unexplained.size) throw new Error(`Say what these are for, in a comment above each: ${[...unexplained].join(", ")}`);
components.sort((a, b) => a.name.localeCompare(b.name));
const patterns = examplesIn("patterns", "patterns");

// --- Add what code can't say: <Name>.metadata.ts --------------------------

const names = components.map((c) => c.name);
/** Spelled the way the lookup server compares names. */
const plainName = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const taken = new Map(names.map((name) => [plainName(name), name]));

/** The choices of a prop such as `"sm" | "md"`, without its sizes for each screen, and without the tokens of an app: those can be anything. */
const choices = (type) =>
  type
    .replace(/, or \{.*$/, "")
    .split(" | ")
    .filter((t) => !t.startsWith("Token<"))
    .map((t) => {
      try {
        return JSON.parse(t);
      } catch {
        return undefined;
      }
    });

for (const c of components) {
  const wrong = (problem) => {
    throw new Error(`${c.name}.metadata.ts: ${problem}`);
  };
  // From the source, not what was built, so an open Storybook shows what was just saved.
  const source = program.getSourceFile(join(pkg, "src", c.name, `${c.name}.metadata.ts`).replaceAll("\\", "/"));
  if (!source) wrong("is missing. Copy the closest component's, in packages/react/src, to its folder");
  const [mistake] = [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)];
  if (mistake) wrong(`line ${source.getLineAndCharacterOfPosition(mistake.start).line + 1}: ${ts.flattenDiagnosticMessageText(mistake.messageText, "\n")}`);
  const { outputText } = ts.transpileModule(source.text, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext } });
  c.metadata = (await import(`data:text/javascript,${encodeURIComponent(outputText)}`)).default;
  // Each brand says in its own file what it is.
  if (c.name === "Provider") {
    c.metadata.variants.brand = Object.fromEntries(
      Object.entries(brandInfo).map(([brand, { description }]) => [
        brand,
        description || wrong(`say what ${brand} looks like, as $description in packages/tokens/src/brand/${brand}.tokens.json`),
      ]),
    );
    c.parts[0].props.brand.default = JSON.stringify(defaultBrand);
  }
  const { usage, variants = {}, composition = {}, related, aiHints } = c.metadata;

  if (!usage.useCases.length || !usage.antiPatterns.length || !c.metadata.accessibility.notes.length || !aiHints.keywords.length || !aiHints.aliases.length)
    wrong("needs use cases, anti-patterns, accessibility notes, keywords, and aliases: the other names people know it by");
  for (const name of [...Object.keys(related), ...(composition.partners ?? [])])
    if (!names.includes(name) || name === c.name) wrong(`${name} is no other component`);

  // Every choice explained, and none that is gone.
  const prop = (path) => {
    const dot = path.lastIndexOf(".");
    return c.parts.find((p) => p.name === (dot < 0 ? c.name : `${c.name}.${path.slice(0, dot)}`))?.props[path.slice(dot + 1)];
  };
  for (const [path, purposes] of Object.entries(variants)) {
    const all = choices(prop(path)?.type ?? wrong(`there is no prop ${path}`));
    for (const choice of all) if (!purposes[choice]) wrong(`say what ${path}="${choice}" is for`);
    for (const choice of Object.keys(purposes)) if (!all.includes(choice)) wrong(`${path}="${choice}" doesn't exist`);
  }
  for (const p of c.parts)
    for (const name of ["appearance", "tone", "orientation"]) {
      const path = [...p.name.split(".").slice(1), name].join(".");
      if (p.props[name]?.own && !variants[path]) wrong(`say what each ${path} is for`);
    }

  // One form for all: each example with the choice it shows, if any.
  c.written = c.metadata;
  c.metadata = wholeMetadata(c.written, c.parts[0].props);
  const shown = Object.values(c.metadata.examples)
    .flatMap((all) => Object.values(all))
    .flatMap((e) => e.shows ?? []);
  for (const [path, purposes] of Object.entries(variants))
    for (const choice of Object.keys(purposes))
      if (!shown.includes(path) && !shown.includes(`${path}="${choice}"`)) wrong(`no example shows ${path}="${choice}"`);
  for (const show of shown)
    if (!variants[show] && !Object.entries(variants).some(([path, all]) => Object.keys(all).some((choice) => show === `${path}="${choice}"`)))
      wrong(`an example shows ${show}, which is not in variants`);

  // Every part in its place.
  if (c.parts.length > 1 && !(composition.anatomy && composition.lastResort))
    wrong("needs an anatomy that shows its parts, and lastResort: what needs them, because its props can't do it");
  const drawn = [...(composition.anatomy ?? "").matchAll(/<([A-Z][\w.]*)/g)].map((m) => m[1]);
  for (const p of c.parts) if (composition.anatomy && !drawn.includes(p.name)) wrong(`${p.name} is not in the anatomy`);
  for (const name of drawn) if (!components.some((o) => o.parts.some((p) => p.name === name))) wrong(`the anatomy has ${name}, which doesn't exist`);

  // One answer for each name people ask for.
  for (const alias of aiHints.aliases) {
    const other = taken.get(plainName(alias));
    if (other) wrong(`"${alias}" already means ${other}`);
    taken.set(plainName(alias), c.name);
  }
  // Names in backticks that look like a component must be one.
  for (const [, name] of JSON.stringify(c.metadata).matchAll(/`<?([A-Z][a-z]\w*(?:\.[A-Z]\w*)?)/g))
    if (!components.some((o) => o.parts.some((p) => p.name === name))) wrong(`mentions ${name}, which doesn't exist`);
}

// --- What goes in what ----------------------------------------------------

/** What "anything to press" means in `never`. */
const pressable = groups.Inputs.filter((name) => !["ButtonGroup", "Fieldset", "Form"].includes(name)).concat("Link", "Menu");
const isMadeOfParts = (c) => c.parts.length > 1 && /placed by hand|\bparts\b/i.test(c.parts[0].props.children?.description ?? "parts");

for (const c of components) {
  const wrong = (problem) => {
    throw new Error(`${c.name}.metadata.ts: ${problem}`);
  };
  const { slots = {}, never = {} } = c.written.composition ?? {};
  const props = c.parts[0].props;
  const holds = holding(props);
  for (const name of Object.keys(slots)) if (!props[name]) wrong(`slots: there is no prop ${name}`);
  for (const name of holds)
    if (!slots[name] && !usualSlots[name] && !(name === "children" && (isMadeOfParts(c) || (!props.children.own && !c.written.composition?.slots))))
      wrong(`slots: say what goes in ${name}`);
  for (const name of Object.keys(never)) if (name !== "anything to press" && !names.includes(name)) wrong(`never: ${name} is no component`);
  delete c.written;
}
/** Our own code keeps to it, or agents would copy the mistake. */
for (const file of [join(pkg, "patterns"), join(root, "apps/storybook/stories"), join(root, "apps/playground/src"), join(root, "apps/site/src")]
  .filter(existsSync)
  .flatMap(sourcesIn)
  .concat(sourcesIn(join(pkg, "src")).filter((file) => /[\\/]examples[\\/]|\.stories\.tsx$/.test(file))))
  for (const { component, inside, line } of elementsIn(file).elements)
    for (const outer of component ? inside : []) {
      const never = components.find((c) => c.name === outer)?.metadata.composition.never ?? {};
      const why = never[component] ?? (pressable.includes(component) && never["anything to press"]);
      if (why) throw new Error(`${file}:${line} has ${component} in ${outer}. ${why}`);
    }

// --- Why it is so ---------------------------------------------------------

const decisions = JSON.parse(read(pkg, "decisions.json"));
for (const [i, entry] of decisions.entries()) {
  if (decisions.findIndex((e) => e.id === entry.id) !== i) throw new Error(`decisions.json: ${entry.id} is there twice`);
  for (const name of entry.components) if (!names.includes(name)) throw new Error(`decisions.json: ${entry.id} names ${name}, which doesn't exist`);
}
for (const { components: of } of measured) for (const name of of) if (!names.includes(name)) throw new Error(`contrast: ${name} doesn't exist`);
const about = (list, c) => list.filter((e) => e.components.includes(c.name));

/** What each group is for. Without this, an agent can't tell the tiers apart. */
const tokenNotes = {
  ...notes,
  component:
    "Where one component differs. Only for a theme that changes that component alone: each follows the token it points at until you set it. In your own CSS, use the groups above.",
};

const tokenList = {};
for (const [group, values] of Object.entries(tokens)) {
  tokenList[group] = Object.entries(values).map(([name, value]) => {
    const pair = /^light-dark\((.+), ((?:#|rgb).+)\)$/.exec(value);
    return {
      name: cssName(group, name),
      tier: tiers[`${group}.${name}`] ?? tiers[`${group}.${name.replace(".", "_")}`],
      ...(purposes[`${group}.${name}`] && { purpose: purposes[`${group}.${name}`] }),
      ...(pair ? { light: pair[1], dark: pair[2] } : { value }),
      ...(group in densities.compact && { compact: densities.compact[group][name], comfortable: densities.comfortable[group][name] }),
    };
  });
}
// Half steps stand between the whole ones.
for (const scale of ["space", "sizing"]) tokenList[scale].sort((a, b) => parseFloat(a.value) - parseFloat(b.value));
tokenList.screen = Object.entries(screens).map(([name, width]) => ({ name, tier: "primitive", purpose: purposes[`screen.${name}`], value: `${width}px` }));
tokenList.component = Object.keys(vars)
  .filter((group) => !(group in tokens))
  .flatMap((group) =>
    Object.keys(vars[group]).map((name) => ({
      name: cssName(group, name),
      tier: "component",
      ...(purposes[`${group}.${name}`] && { purpose: purposes[`${group}.${name}`] }),
      ...(follows[group]?.[name]
        ? { value: `var(${cssName(...follows[group][name].split("."))})` }
        : { value: componentSizes.normal[group][name], compact: componentSizes.compact[group][name], comfortable: componentSizes.comfortable[group][name] }),
    })),
  );

// --- Write it out ---------------------------------------------------------

const { version } = JSON.parse(read(pkg, "package.json"));
const guide = read(pkg, "guide.md").replaceAll("\r\n", "\n").trim();
const data = { format: 8, version, guide, components, patterns, tokens: tokenList, tokenNotes, contrast: measured, decisions };

const cell = (s) => s.replaceAll("|", "\\|");
const code = (e) => `### ${e.title}\n\n\`\`\`tsx\n${e.code}\n\`\`\``;
/** A long list of choices without its hovered and pressed colors, or the name of the prop above that takes the same. */
function shortType(type, seen, name) {
  const same = seen.get(type);
  if (same) return `as \`${same}\``;
  if (type.length > 40) seen.set(type, name);
  const all = type.split(" | ");
  const kept = all.filter((one) => !/^"\w+(Hovered|Pressed)"$/.test(one));
  return all.length - kept.length > 3 ? `\`${kept.join(" | ")}\`, most also with \`Hovered\` or \`Pressed\` after it` : `\`${type}\``;
}
/** Our own props in full. The names of the rest are enough: an agent finds their types in its editor or with TypeScript. */
const propList = ({ props }) => {
  const all = Object.entries(props).filter(([name]) => !["className", "data-testid"].includes(name));
  const own = all.filter(([, p]) => p.own || p.required);
  const seen = new Map();
  const rest = all.filter((entry) => !own.includes(entry)).map(([name]) => `\`${name}\``);
  return [
    ...own.map(
      ([name, p]) =>
        `- \`${name}\`${p.required ? " (required)" : ""}: ${shortType(p.type, seen, name)}${p.default ? ` = ${/`/.test(p.default) ? p.default : `\`${p.default}\``}` : ""}. ${p.description.replace(/\s*\n\s*/g, " ")}`,
    ),
    ...(rest.length ? [`- More: ${rest.join(", ")}`] : []),
  ].join("\n");
};
/** Set up with props too, such as `Command.Dialog`. The others are placed by hand, which few need. */
const isReady = (c, p) => p === c.parts[0] || c.shapes.includes(p) || "items" in p.props;

// A running Storybook reads these files. So nothing is deleted first: files are replaced where they are, only when they changed.
const written = new Set();
/** Leaves a file that stays the same alone, so an open Storybook doesn't reload for it. */
const save = (path, content) => {
  if (existsSync(path) && readFileSync(path, "utf8") === content) return;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
};
const write = (file, text) => {
  const path = join(out, file);
  written.add(path);
  save(path, text.trim() + "\n");
};

/** When to use each choice and state, by group. */
const usageGroups = (m) =>
  Object.entries(m.examples).map(([group, all]) => [
    group,
    Object.entries(all).map(
      ([story, e]) =>
        `${story.replace(/(?<=[a-z])(?=[A-Z0-9])|(?<=[A-Z])(?=[A-Z][a-z])/g, " ")}${e.shows ? ` (${e.shows})` : ""}: ${e.when.replace(/^Use it when/, "When")}`,
    ),
  ]);

/** What goes in it, and what never does. */
const inIt = (m) => Object.entries(m.composition.slots).map(([name, what]) => `\`${name}\`: ${what.join(", ")}`);
const notInIt = (m) => Object.entries(m.composition.never ?? {}).map(([name, why]) => `Never ${names.includes(name) ? `\`${name}\`` : name} in it. ${why}.`);
const patternOf = (m) =>
  m.accessibility.pattern && { name: m.accessibility.pattern, url: `https://www.w3.org/WAI/ARIA/apg/patterns/${m.accessibility.pattern}/` };

const lastResort = (m) => `Set it up with its props. Place the parts by hand only for ${m.composition.lastResort}.`;

/** The guidance, for a component's page. */
function guidance(c) {
  const m = c.metadata;
  const list = (items) => items.map((i) => `- ${i}`).join("\n");
  const section = (title, ...text) => (text.some(Boolean) ? [`## ${title}`, ...text.filter(Boolean)] : []);
  return [
    ...section("When to use it", list(m.usage.useCases)),
    ...section("Usage", list(usageGroups(m).flatMap(([, lines]) => lines))),
    ...section("Avoid", m.usage.antiPatterns.map((a) => `- **${a.scenario}.** ${a.reason}. Instead: ${a.alternative}.`).join("\n")),
    ...section(
      "Choices",
      ...Object.entries(m.variants ?? {}).map(
        ([prop, all]) => `\`${prop}\`\n\n${list(Object.entries(all).map(([choice, purpose]) => `\`${choice}\`: ${purpose}`))}`,
      ),
    ),
    ...section("What goes in it", list([...inIt(m), ...notInIt(m)])),
    ...(m.composition?.anatomy
      ? section(
          "Parts, as a last resort",
          `${lastResort(m)} Their props are in \`@parfait-ui/react/docs/metadata/${kebab(c.name)}.json\`, under \`props\`.`,
          `\`\`\`tsx\n${m.composition.anatomy}\n\`\`\``,
        )
      : []),
    ...section("Behavior", m.behavior && list(m.behavior)),
    ...section("Writing", m.content && list(m.content)),
    // The keys work by themselves, so they are only in Storybook and the metadata.
    ...section("Accessibility", list(m.accessibility.notes)),
    ...section("Related", list(Object.entries(m.related).map(([name, when]) => `[${name}](${kebab(name)}.md): ${when}`))),
  ];
}

for (const c of components)
  write(
    `components/${kebab(c.name)}.md`,
    [
      `# ${c.name}`,
      c.parts[0].description,
      `\`import { ${c.name} } from "@parfait-ui/react";\``,
      ...guidance(c),
      "## Examples",
      ...c.examples.map(code),
      "## Props",
      ...[c.parts[0], ...c.shapes, ...c.parts.slice(1)]
        .filter((p) => isReady(c, p))
        .map((p, i) => `### ${p.name}\n\n${i ? p.description + "\n\n" : ""}${propList(p)}`),
    ].join("\n\n"),
  );

write("patterns.md", ["# Patterns", "Whole pieces of UI built from several components.", ...patterns.map(code)].join("\n\n"));
/** What each is for has a column when any says so. */
const tokenTable = (titles, list, values) => {
  const isFor = list.some((t) => t.purpose);
  return [
    ["Variable", ...titles, ...(isFor ? ["For"] : [])],
    [...titles, "", ...(isFor ? [""] : [])].map(() => "---"),
    ...list.map((t) => [`\`${t.name}\``, ...values(t), ...(isFor ? [t.purpose ?? ""] : [])]),
  ].map((row) => `| ${row.join(" | ")} |`);
};
write(
  "tokens.md",
  [
    "# Tokens",
    "Use these in your own CSS and layout styles. Colors change with light and dark mode by themselves.",
    ...Object.entries(tokenList).map(
      ([g, list]) =>
        `## ${g}\n\n${tokenNotes[g] ? tokenNotes[g] + "\n\n" : ""}` +
        (list[0].light
          ? ["| Variable | Light | Dark | For |", "|---|---|---|---|", ...list.map((t) => `| \`${t.name}\` | ${t.light} | ${t.dark} | ${t.purpose ?? ""} |`)]
          : g === "component"
            ? [
                "| Variable | Follows, or its own size | For |",
                "|---|---|---|",
                ...list.map(
                  (t) =>
                    `| \`${t.name}\` | ${t.compact ? `${t.compact} compact, ${t.value} normal, ${t.comfortable} comfortable` : t.value} | ${t.purpose ?? ""} |`,
                ),
              ]
            : g === "screen"
              ? ["| Name | From | For |", "|---|---|---|", ...list.map((t) => `| \`${t.name}\` | ${t.value} | ${t.purpose} |`)]
              : list[0].compact
                ? tokenTable(["Compact", "Normal", "Comfortable"], list, (t) => [t.compact, t.value, t.comfortable])
                : tokenTable(["Value"], list, (t) => [t.value])
        ).join("\n"),
    ),
    "## Contrast",
    "Measured. Text needs 4.5, edges need 3.",
    [
      "| Color | On | Needs | Light | Dark | For |",
      "|---|---|---|---|---|---|",
      ...measured.map((c) => `| ${c.color} | ${c.on} | ${c.least} | ${c.light} | ${c.dark} | ${c.for} |`),
    ].join("\n"),
  ].join("\n\n"),
);
write(
  "llms.txt",
  [
    `# Parfait UI, version ${version}`,
    "> For building an app with this React design system. These files match the installed version.",
    guide,
    "## Components",
    "Read a component's page before you use it: `components/data-table.md` for `DataTable`. Open only those you need, at most four at once: a longer answer gets cut off.",
    ...Object.keys(groups).map(
      (g) =>
        `### ${g}\n\n` +
        components
          .filter((c) => c.group === g)
          .map((c) => `- ${c.name}: ${/^.+?[.](?= |$)/.exec(c.parts[0].description.split("\n")[0])[0]}`)
          .join("\n"),
    ),
    "## More",
    "- [Patterns](patterns.md): a whole form, list, page or landing page to start from\n- [Tokens](tokens.md): every color, space, radius and text size, for your own CSS. It is long, so search it for a name\n- [metadata/index.json](metadata/index.json): every component's use cases and keywords\n- [decisions.json](decisions.json): why the system is as it is",
  ].join("\n\n"),
);

// For agents that load instructions only when they need them.
write(
  "skills/parfait/SKILL.md",
  `---
name: parfait
description: Builds and changes user interface with the Parfait UI React design system (@parfait-ui/react). Use it whenever you write or edit a page, form, table, dialog, menu or any other UI in an app that has @parfait-ui/react installed.
---

# Building UI with Parfait UI

Paths start at \`node_modules/@parfait-ui/react/docs/\`.

1. Read \`llms.txt\`: the rules for every page, and the list of components.
2. Read \`components/<name>.md\` for each component you will use: its props, what to avoid, and examples to copy. Open at most four at once: a longer answer gets cut off. Don't guess a prop.
3. For a whole form or page, start from \`patterns.md\`. For your own CSS, search \`tokens.md\` for a variable.
4. Check it with TypeScript, and with the \`@parfait-ui/eslint-plugin\` rules if the app has them. Both say what to write instead.

If the \`parfait\` lookup server (MCP) is connected, ask it instead of reading the files.`,
);

// --- For search -----------------------------------------------------------
// index.json is small: enough to pick a component. Its own file has the rest.

write("decisions.json", JSON.stringify(decisions, null, 1));
write("metadata/schema.json", JSON.stringify(jsonSchema, null, 1));
/** Storybook's id: "Inputs/Button" and `WithIcon` make "inputs-button--with-icon". */
const storyId = (c, story) =>
  `${c.group.toLowerCase().replaceAll(" ", "-")}-${c.name.toLowerCase()}--${story
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/([a-z])(\d)/gi, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase()}`;
/** What a design tool's version of it should have. There is no design file yet, so this is what to build one from. */
function design(c) {
  const own = Object.entries(c.parts[0].props).filter(([prop, p]) => p.own || p.type === "boolean" || c.metadata.composition.slots[prop]);
  return Object.fromEntries(
    own.flatMap(([prop, p]) => {
      const options = choices(p.type),
        name = prop
          .replace(/^is(?=[A-Z])/, "")
          .replace(/([a-z])([A-Z])/g, "$1 $2")
          .toLowerCase()
          .replace(/^./, (l) => l.toUpperCase());
      if (options.length > 1 && options.every((o) => typeof o === "string")) return [[name, { type: "variant", prop, options }]];
      if (p.type === "boolean" && /^is[A-Z]|^allows/.test(prop)) return [[name, { type: "boolean", prop }]];
      if (["label", "title", "legend", "description", "errorMessage", "placeholder"].includes(prop)) return [[name, { type: "text", prop }]];
      return c.metadata.composition.slots[prop] ? [[prop === "children" ? "Content" : name, { type: "slot", prop }]] : [];
    }),
  );
}
const header = (c) => ({
  name: c.name,
  category: c.group,
  description: c.parts[0].description.replace(/\s*\n\s*/g, " "),
  import: `import { ${c.name} } from "@parfait-ui/react";`,
});
write(
  "metadata/index.json",
  JSON.stringify(
    components.map((c) => ({ ...header(c), useCases: c.metadata.usage.useCases, ...c.metadata.aiHints, file: `${kebab(c.name)}.json` })),
    null,
    1,
  ),
);
for (const c of components) {
  const { usage, examples, variants, composition, behavior, content, accessibility, related, aiHints } = c.metadata;
  const orNothing = (list) => (list.length ? list : undefined);
  const at = (path) => c.parts.find((p) => p.name === [c.name, ...path.split(".").slice(0, -1)].join(".")).props[path.split(".").at(-1)];
  const all = {
    $schema: "./schema.json",
    component: { ...header(c), status: "stable" },
    usage: { ...usage, commonPatterns: c.examples.map((e) => ({ name: e.name, description: e.title, composition: e.code })) },
    examples: Object.fromEntries(
      Object.entries(examples).map(([group, all]) => [
        group,
        Object.fromEntries(Object.entries(all).map(([story, e]) => [story, { ...e, story: storyId(c, story) }])),
      ]),
    ),
    ...(variants && {
      variants: Object.fromEntries(
        Object.entries(variants).map(([path, purpose]) => [path, { options: Object.keys(purpose), default: at(path).default, purpose }]),
      ),
    }),
    composition: { ...composition, parts: Object.fromEntries(c.parts.slice(1).map((p) => [p.name, p.description])) },
    behavior: { states: Object.keys(c.parts[0].props).filter((name) => /^is[A-Z]/.test(name)), notes: behavior ?? [] },
    ...(content && { content }),
    accessibility: {
      ...accessibility,
      pattern: patternOf(c.metadata),
      contrast: orNothing(measured.filter((m) => m.components.includes(c.name)).map(({ components, ...m }) => m)),
    },
    related,
    decisions: orNothing(about(decisions, c).map(({ id, title, why, tradeoffs }) => ({ id, title, why, tradeoffs }))),
    design: design(c),
    aiHints,
    props: Object.fromEntries([...c.parts, ...c.shapes].map((p) => [p.name, p.props])),
  };
  const checked = schema.safeParse(JSON.parse(JSON.stringify(all)));
  if (!checked.success) throw new Error(`metadata/${kebab(c.name)}.json: ${checked.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
  write(`metadata/${kebab(c.name)}.json`, JSON.stringify(all, null, 1));
}

/** Pieces that make sense by themselves, because a search returns one without the rest. */
const chunks = [];
const chunk = (id, about, title, text) => text && chunks.push({ id, ...about, title, text });
for (const c of components) {
  const m = c.metadata,
    about = { component: c.name, category: c.group },
    id = kebab(c.name);
  const add = (section, title, text) => chunk(`${id}#${section}`, { ...about, section, file: `components/${id}.md` }, `${c.name}: ${title}`, text);
  add(
    "overview",
    "what it is and when to use it",
    [
      header(c).description,
      `Use ${c.name} for: ${m.usage.useCases.join("; ")}.`,
      `Not ${c.name}, but: ${Object.entries(m.related)
        .map(([name, when]) => `${name} for ${when}`)
        .join("; ")}.`,
      `Also called: ${[...m.aiHints.aliases, ...m.aiHints.keywords].join(", ")}.`,
    ].join("\n"),
  );
  add(
    "usage",
    "when to use each choice and state",
    usageGroups(m)
      .flatMap(([group, lines]) => lines.map((line) => `${c.name} ${group.toLowerCase()}, ${line}`))
      .join("\n"),
  );
  add("avoid", "what to avoid", m.usage.antiPatterns.map((a) => `Avoid: ${a.scenario}. Why: ${a.reason}. Instead: ${a.alternative}.`).join("\n"));
  add(
    "choices",
    "which choice to pick",
    Object.entries(m.variants ?? {})
      .flatMap(([prop, all]) => Object.entries(all).map(([choice, purpose]) => `${c.name} ${prop}="${choice}": ${purpose}.`))
      .join("\n"),
  );
  add(
    "parts",
    "its parts and what goes with it",
    m.composition?.anatomy &&
      `${lastResort(m)}\n${m.composition.anatomy}\n${c.parts
        .slice(1)
        .map((p) => `${p.name}: ${p.description.replace(/\s*\n\s*/g, " ")}`)
        .join("\n")}`,
  );
  add("contents", "what goes in it", [...inIt(m), ...notInIt(m)].join("\n"));
  add("behavior", "how it behaves, and how to write its words", [...(m.behavior ?? []), ...(m.content ?? [])].join("\n"));
  add(
    "accessibility",
    "keyboard and screen readers",
    [...Object.entries(m.accessibility.keyboard ?? {}).map(([k, does]) => `${k}: ${does}.`), ...m.accessibility.notes].join("\n"),
  );
  for (const p of [...c.parts, ...c.shapes])
    chunk(
      `${id}#${c.shapes.includes(p) ? "shape" : "props"}-${kebab(p.name.split(".")[1] ?? p.name)}`,
      { ...about, section: "props", file: isReady(c, p) ? `components/${id}.md` : `metadata/${id}.json` },
      p.name.startsWith(c.name) ? `${p.name}: props` : `${c.name}, ${p.name}: props`,
      Object.entries(p.props)
        .map(
          ([name, x]) =>
            `${name}${x.required ? " (required)" : ""}: ${x.type}${x.default ? ` = ${x.default}` : ""}${x.description ? `. ${x.description}` : ""}`,
        )
        .join("\n"),
    );
}
for (const e of [...components.flatMap((c) => c.examples), ...patterns]) {
  const owner = components.find((c) => c.examples.includes(e));
  chunk(
    `example/${e.name}`,
    { ...(owner && { component: owner.name, category: owner.group }), section: "example", file: owner ? `components/${kebab(owner.name)}.md` : "patterns.md" },
    `Example: ${e.title}`,
    e.code,
  );
}
for (const d of decisions)
  chunk(
    `decision/${d.id}`,
    { section: "decision", components: d.components, file: "decisions.json" },
    `Why: ${d.title}`,
    [d.decision, `Why: ${d.why}`, `The price: ${d.tradeoffs.join(". ")}.`, ...d.alternatives.map((a) => `Not: ${a.option}. ${a.whyNot}.`)].join("\n"),
  );
guide
  .split(/^## /m)
  .slice(1)
  .forEach((part) => {
    const [title, ...text] = part.split("\n");
    if (title === "Rules")
      text
        .join("\n")
        .trim()
        .split(/\n(?=- |\*\*)/)
        .filter((rule) => rule.startsWith("- "))
        .forEach((rule, i) => chunk(`rules#${i + 1}`, { section: "rule", file: "llms.txt" }, "Rule for every page", rule.slice(2)));
    else chunk(`guide#${kebab(title.replaceAll(" ", ""))}`, { section: "guide", file: "llms.txt" }, title, text.join("\n").trim());
  });
write("chunks.jsonl", chunks.map((c) => JSON.stringify(c)).join("\n"));

write("data.json", JSON.stringify(data));
write("code.json", JSON.stringify({ ...data, decisions: undefined, components: components.map((c) => ({ ...c, metadata: undefined })) }));
// What an earlier build made and this one didn't.
for (const entry of readdirSync(out, { recursive: true, withFileTypes: true })) {
  const path = join(entry.parentPath, entry.name);
  if (entry.isFile() && !written.has(path)) rmSync(path);
}
save(join(root, "packages/mcp/data.json"), JSON.stringify(data) + "\n");
console.log(
  `Docs: ${components.length} components, ${components.flatMap((c) => c.examples).length + patterns.length} examples, ${chunks.length} pieces for search`,
);
