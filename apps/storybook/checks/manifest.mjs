// pnpm test:manifest: checks what the built Storybook tells agents, in dist/manifests. Every component and guide
// must be there, and every story's code must work when it is copied into an app.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript-api";

const app = join(process.cwd(), "apps/storybook").replaceAll("\\", "/");
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const components = Object.values(read(`${app}/dist/manifests/components.json`).components);
const docs = Object.values(read(`${app}/dist/manifests/docs.json`).docs);
const problems = [];
const check = (isRight, problem) => {
  if (!isRight) problems.push(problem);
};

const names = Object.values(read("packages/react/groups.json")).flat();
for (const name of names)
  check(
    components.some((c) => c.name === name),
    `${name} is missing`,
  );
for (const c of components) {
  check(names.includes(c.name), `${c.name} is no component`);
  check(existsSync(join(app, c.path)), `${c.name}: there is no ${c.path}`);
  check(/[.!?]$/.test(c.summary ?? ""), `${c.name}: its summary isn't a whole sentence. Put an empty line after the first one of its comment`);
  check(/^## Props$/m.test(c.apiDescription ?? ""), `${c.name}: its props are missing`);
  check(c.stories.length, `${c.name}: it has no stories`);
  for (const s of c.stories) check(!s.error && s.snippet && s.description, `${s.id}: ${s.error?.message ?? "its code or description is missing"}`);
}

// A guide can stay out, but only when it says so.
for (const file of readdirSync(`${app}/guides`, { recursive: true }).filter((name) => name.endsWith(".mdx"))) {
  if (readFileSync(`${app}/guides/${file}`, "utf8").includes('tags={["!manifest"]}')) continue;
  check(
    docs.some((d) => d.path.endsWith(`/guides/${file.replaceAll("\\", "/")}`)),
    `${file} is missing`,
  );
}
for (const d of docs) {
  check(d.summary, `${d.id}: it needs a sentence under its title`);
  const words = d.content.replace(/^```[\s\S]*?^```$/gm, "");
  const left = /^<[A-Z]\w*|^import .*|\?path=\S+/m.exec(words)?.[0];
  check(!left, `${d.id}: agents can't read ${left}. Say what it shows in manifest/guides.ts`);
}

// Each story as a file of its own, beside the app's.
const files = new Map(components.flatMap((c) => c.stories.map((s) => [`${app}/${s.id}.snippet.tsx`, { id: s.id, code: `${c.import}\n\n${s.snippet}` }])));
const options = {
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022,
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  types: [],
};
const host = ts.createCompilerHost(options);
const { fileExists, readFile, getSourceFile } = host;
host.fileExists = (file) => files.has(file) || fileExists(file);
host.readFile = (file) => files.get(file)?.code ?? readFile(file);
host.getSourceFile = (file, version, ...rest) =>
  files.has(file) ? ts.createSourceFile(file, files.get(file).code, version, true) : getSourceFile.call(host, file, version, ...rest);
const program = ts.createProgram([...files.keys()], options, host);
for (const [file, { id }] of files) {
  const [first] = ts.getPreEmitDiagnostics(program, program.getSourceFile(file));
  check(!first, `${id}: its code doesn't work alone. ${first && ts.flattenDiagnosticMessageText(first.messageText, " ")}`);
}

console.log(`${components.length} components, ${files.size} stories, ${docs.length} guides, ${problems.length} problems`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
}
