// pnpm bootstrap: turns a fresh clone of this template into the design system of one company. It asks a few questions, gives
// every file its new names, makes a brand from one color or a whole brand guide, and takes away what only the template needs, this file too.
// It runs before anything is installed, so it uses nothing but Node. With all answers as options it asks nothing:
//   pnpm bootstrap --name "Acme UI" --package @acme/react --prefix acme --color 0a7cff --yes
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const here = join(dirname(fileURLToPath(import.meta.url)), "../..");
/** The other packages of ours, and those the guides talk about. */
const taken = ["tokens", "styles", "icons", "mcp", "eslint-plugin", "experimental", "storybook"];
/** Letters that don't come apart into a plain one and its accent. */
const plain = { ß: "ss", æ: "ae", œ: "oe", ø: "o", ł: "l", đ: "d", ı: "i" };
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[ßæœøłđı]/g, (letter) => plain[letter])
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z\d]+/g, "-")
    .replace(/^-|-$/g, "");
const capital = (text) => text.replace(/^./, (c) => c.toUpperCase());

// --- The answers ----------------------------------------------------------

/** Each answer, what is wrong with one, and a first guess from those before it. */
export const questions = {
  name: {
    ask: "What is the system called? Such as Acme UI. People read this in the docs",
    guess: () => undefined,
    wrong: (name) => !/^[\p{L}\d][\p{L}\d .&-]*$/u.test(name) && "Use letters, numbers and spaces.",
  },
  prefix: {
    ask: "What do its CSS variables start with? One short word, such as acme for --acme-bg-page",
    /** The first word that can be one. A name in other letters than ours has none. */
    guess: ({ name }) =>
      slug(name)
        .split("-")
        .map((word) => word.replace(/^\d+/, "").slice(0, 12))
        .find((word) => !questions.prefix.wrong(word)) ?? "acme",
    wrong: (prefix) =>
      (!/^[a-z][a-z\d]{1,11}$/.test(prefix) && "Use 2 to 12 small letters and numbers, starting with a letter.") ||
      (isWord(prefix) && "That word means something in code. Take another."),
  },
  package: {
    ask: "Which npm package do apps install?",
    guess: ({ prefix }) => `@${prefix}/react`,
    wrong: (name) =>
      (!/^@[a-z\d][a-z\d-]*\/[a-z\d][a-z\d-]*$/.test(name) &&
        "Write it as @company/name. The first half says that it is yours, and lets npm look for it in your private registry.") ||
      (taken.includes(name.split("/")[1]) && `Another package here is called ${name.split("/")[1]}. Take another name.`),
  },
  color: {
    ask: "What is your main color, such as #0a7cff? Or the file of your brand guide, such as brand-guide.json",
    guess: () => undefined,
    wrong: async (color, { prefix = "brand" } = {}) => {
      if (isFile(color)) return (await import("../brand/brand-guide.mjs")).guideFrom(color, prefix).problems.join("\n  ");
      return !(await import("../brand/brand.mjs")).hexFrom(color) && "Write it as six numbers and letters, such as #0a7cff, or give a file that ends in .json.";
    },
  },
  buttons: {
    /** Only a color that looks like deleting needs this. A brand guide says it itself. */
    when: async ({ color }) => !isFile(color) && !!(await clash(color)),
    ask: async ({ color }) => `${await clash(color)}\nWhich one`,
    guess: () => "black-main",
    wrong: async (look) => !(await import("../brand/brand.mjs")).choices[look] && "Write black-main or quiet-delete.",
  },
  site: {
    ask: "Keep the marketing page as an example? It is about this template, so you would write it again (y/n)",
    guess: () => "n",
    wrong: (answer) => !/^(y|yes|n|no)$/i.test(answer) && "Answer y or n.",
  },
};
const isFile = (color) => color.trim().endsWith(".json");
/** What to say when the main button would look like the one that deletes. */
async function clash(color) {
  const { hexFrom, sayWhat } = await import("../brand/brand.mjs"),
    { brandColors } = await import("../brand/brand-colors.mjs"),
    made = brandColors(hexFrom(color));
  return made.problem && sayWhat(hexFrom(color), made);
}
/** The prefix is also a name in code, where words such as `new` can't be one. */
function isWord(prefix) {
  try {
    new Function(`"use strict"; const ${prefix} = 1;`);
    return ["data", "react", "node", "test", "tokens", "styles", "undefined"].includes(prefix);
  } catch {
    return true;
  }
}

// --- The names ------------------------------------------------------------

/** What becomes what, the longest first. */
export function renames({ name, prefix, package: pkg }) {
  const [scope, short] = pkg.split("/");
  return [
    ["@parfait-ui/react", pkg],
    ["@parfait-ui\\/react", `${scope}\\/${short}`],
    ["parfait-ui-react-", `${scope.slice(1)}-${short}-`],
    ["@parfait-ui", scope],
    ["Parfait UI", name],
    ["parfait-ui", slug(name) || prefix],
    ["Parfait", capital(prefix)],
    ["parfait", prefix],
  ];
}
const places = new RegExp(
  renames({ name: "", prefix: "", package: "@/" })
    .map(([from]) => from.replace(/[\\/]/g, "\\$&"))
    .join("|"),
  "g",
);
/** All in one go, so a new name that has an old one in it isn't changed twice. */
export const renamed = (text, pairs) => {
  const to = new Map(pairs);
  return text.replace(places, (from) => to.get(from));
};

/** What stands between \`template\` and \`/template\` in a comment is only true before the clone is somebody's own. */
export const withoutTemplate = (text) =>
  text.replace(/^[^\S\n]*(?:<!--|\{\/\*) template (?:-->|\*\/\})\n[\s\S]*?^[^\S\n]*(?:<!--|\{\/\*) \/template (?:-->|\*\/\})\n\n?/gm, "");

const picture = /\.(png|jpe?g|gif|webp|avif|ico|woff2?)$/;
/** The files of the project, and none that are made or installed. */
function filesIn(root) {
  const git = (...args) => execFileSync("git", ["-C", root, ...args], { encoding: "utf8", maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] });
  return git("ls-files", "-co", "--exclude-standard", "-z")
    .split("\0")
    .filter((file) => file && existsSync(join(root, file)));
}

/** Does it all, without a question. Gives what it did, for people to read. */
export async function bootstrap(answers, root = here) {
  const { hexFrom, sayWhat, withLook, writeBrand } = await import("../brand/brand.mjs"),
    { brandColors } = await import("../brand/brand-colors.mjs"),
    { guideFrom, saveGuide } = await import("../brand/brand-guide.mjs");
  const read = (file) => readFileSync(join(root, file), "utf8").replaceAll("\r\n", "\n"),
    write = (file, text) => writeFileSync(join(root, file), text);
  const json = (file, change) => {
    const all = JSON.parse(read(file));
    change(all);
    write(file, `${JSON.stringify(all, null, 2)}\n`);
  };
  const cut = (file, from, to = "") => {
    const text = read(file);
    if (!from.test(text)) throw new Error(`bootstrap: ${file} has changed, and ${from} finds nothing in it`);
    write(file, text.replace(from, to));
  };
  const keepsSite = /^y/i.test(answers.site);
  // Made before anything changes, so a mistake in it leaves the clone as it was.
  const guide = isFile(answers.color) ? guideFrom(answers.color, answers.prefix) : undefined,
    hex = hexFrom(answers.color),
    button = withLook({}, answers.buttons),
    made = guide ? guide.brands?.find(({ name }) => name === guide.default) : brandColors(hex, button);
  if (guide?.problems.length) throw new Error(guide.problems.join("\n"));
  const theirs = guide?.default ?? answers.prefix;
  const did = [];

  // What only the template needs.
  json("package.json", ({ scripts }) => {
    for (const name of ["bootstrap", "test:template", ...(keepsSite ? [] : ["site"])]) delete scripts[name];
  });
  // Where a company's own components in Figma are, only the company knows.
  json("figma.config.json", ({ codeConnect: { documentUrlSubstitutions: links } }) => {
    for (const key in links) links[key] = "https://www.figma.com/design/YOUR-FILE?node-id=0-0";
  });
  // Pictures of the sample brand. The next run of Playwright makes new ones.
  rmSync(join(root, "e2e/visual.spec.ts-snapshots"), { recursive: true, force: true });
  if (!keepsSite) {
    rmSync(join(root, "apps/site"), { recursive: true });
    cut("turbo.json", / {4}\/\/ The page shows what the lookup server[\s\S]*?"site#dev":[\s\S]*?\n\n/);
    cut("turbo.json", /,\s*"apps\/site\/src\/\*\*"/);
    cut("README.md", /^\| `apps\/site`.*\n/m);
    json(".claude/launch.json", (launch) => {
      launch.configurations = launch.configurations.filter(({ name }) => name !== "site");
    });
  }
  rmSync(join(root, "scripts/template"), { recursive: true });

  // Our license says that its notice stays with the code, also in packages. The system itself gets no license, which npm calls UNLICENSED.
  const files = filesIn(root);
  for (const file of files.filter((file) => basename(file) === "LICENSE")) renameSync(join(root, file), join(root, dirname(file), "LICENSE-template"));
  for (const file of files.filter((file) => /^(packages\/[^/]+\/)?package\.json$/.test(file)))
    json(file, (all) => {
      all.license = "UNLICENSED";
      // Nothing of theirs goes out before they say so, and never to everybody by itself.
      all.private = true;
      delete all.publishConfig;
      if (all.version) all.version = "0.0.0";
      if (all.files) all.files = all.files.map((name) => (name === "LICENSE" ? "LICENSE-template" : name));
    });
  for (const file of files.filter((file) => /^packages\/[^/]+\/CHANGELOG\.md$/.test(file))) rmSync(join(root, file));
  did.push("Only your company may use it now. LICENSE-template has the notice of the template, which has to stay with the code");

  // The brand. The guides show one in their code, and its color, so those become theirs.
  const samples = Object.keys(JSON.parse(read("packages/tokens/src/tokens.resolver.json")).modifiers.brand.contexts);
  const before = JSON.parse(read("packages/tokens/src/tokens.resolver.json")).modifiers.brand.default,
    oldColor = JSON.parse(read(`packages/tokens/src/brand/${before}.tokens.json`)).palette.accent600.$value.hex;
  const folder = join(root, "packages/tokens/src");
  if (guide) saveGuide(guide, { isOnly: true, describe: () => `The colors of ${answers.name}, from its brand guide`, folder });
  else
    writeBrand({
      name: answers.prefix,
      palette: made.palette,
      look: answers.buttons,
      description: `The colors of ${answers.name}, made from ${hex}`,
      isOnly: true,
      folder,
    });
  did.push(...(guide ? guide.said : [sayWhat(hex, made, button)]));

  // The names, in every file and its own name.
  const pairs = renames(answers),
    sample = new RegExp(`brand="(${samples.join("|")})"`, "g");
  let changed = 0;
  for (const file of filesIn(root)) {
    if (!picture.test(file)) {
      const text = read(file),
        own = withoutTemplate(text).replace(sample, `brand="${theirs}"`);
      const now = renamed(file.endsWith(".mdx") ? own.replaceAll(oldColor, made.palette.accent600) : own, pairs);
      if (now !== text) {
        write(file, now);
        changed++;
      }
    }
    const to = join(dirname(file), renamed(basename(file), pairs));
    if (to !== join(file)) renameSync(join(root, file), join(root, to));
  }
  did.push(`${changed} files have your names: "${answers.name}", ${answers.package}, --${answers.prefix}-…`);
  return did;
}

// --- As a command ---------------------------------------------------------

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const stop = (text) => {
    console.error(`\n${text}`);
    process.exit(1);
  };
  const { values: given } = parseArgs({
    options: {
      ...Object.fromEntries(Object.keys(questions).map((key) => [key, { type: "string" }])),
      yes: { type: "boolean" },
      "skip-install": { type: "boolean" },
    },
  });
  const git = spawnSync("git", ["-C", here, "status", "--porcelain"], { encoding: "utf8" });
  if (git.status !== 0)
    stop('This needs a git project, so you can see what it changed. Run "git init", then "git add ." and "git commit -m Template", and try again.');
  // The brand guide may lie beside the rest, not committed.
  if (git.stdout.split("\n").some((line) => line.trim() && !/^\?\? "?[^/]+\.json"?$/.test(line.trimEnd())))
    stop("Some files have changes that aren't committed. Commit them first, so you can see what this changes, and go back.");

  const line = createInterface({ input: process.stdin, output: process.stdout });
  const answers = {};
  for (const [key, { ask, guess, wrong, when }] of Object.entries(questions)) {
    if (given[key] === undefined && when && !(await when(answers))) continue;
    const first = guess(answers);
    let answer = given[key] ?? (given.yes ? first : undefined);
    if (answer === undefined && given.yes) stop(`Say --${key} too.`);
    for (let isAsked = answer === undefined; ; isAsked = true) {
      if (isAsked)
        answer = (await line.question(`${typeof ask === "function" ? await ask(answers) : ask}${first ? ` [${first}]` : ""}: `)).trim() || first || "";
      const problem = await wrong(answer, answers);
      if (!problem) break;
      if (given.yes || !process.stdin.isTTY) stop(problem);
      console.log(`  ${problem}`);
    }
    answers[key] = answer;
  }
  if (!given.yes && !/^(y|yes|)$/i.test((await line.question("\nThis changes nearly every file here. Go ahead? [y]: ")).trim())) stop("Nothing has changed.");
  line.close();

  for (const text of await bootstrap(answers)) console.log(`\n${text}`);
  if (!given["skip-install"])
    for (const command of ["pnpm install --no-frozen-lockfile", "pnpm format", "pnpm build"]) {
      console.log(`\n> ${command}`);
      if (spawnSync(command, { cwd: here, shell: true, stdio: "inherit" }).status)
        stop(`"${command}" went wrong. The names and the brand are in place, so fix what it says and run it again.`);
    }
  console.log(
    '\nIt is yours. Next:\n  pnpm storybook   opens it. "Make it yours" under Getting started has what is left to decide\n  pnpm test        checks everything\n  git diff         shows what changed. Commit it when it looks right',
  );
}
