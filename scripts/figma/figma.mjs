// Writes the code that gives a Figma file our tokens, for an agent to run there with Figma's own tools:
//   pnpm figma light           writes scripts/figma/dist/tokens.light.js
//   pnpm figma light --check   the same, but it only says what is different
//   pnpm figma light --only=border,input   only these groups, which is less for an agent to pass on
// Each file has one theme, because more than one in a file needs a paid plan. Figma follows the code: what somebody changed
// there by hand is set back. What isn't in the code is named, never deleted, because a design may use it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const [theme = "light"] = process.argv.slice(2).filter((word) => !word.startsWith("-"));
const isCheck = process.argv.includes("--check");
const only =
  process.argv
    .find((word) => word.startsWith("--only="))
    ?.slice(7)
    .split(",") ?? [];
/** Figma's tools take 50,000 characters at a time. */
function write(name, code, what) {
  const file = `scripts/figma/dist/${name}.js`;
  mkdirSync("scripts/figma/dist", { recursive: true });
  writeFileSync(file, code);
  if (code.length > 50_000) {
    console.error(`${file} has ${code.length} characters, and Figma's tools take 50,000.`);
    process.exit(1);
  }
  console.log(`${file}: ${what}, ${code.length} characters`);
}
/** Without the first lines, which are for people. */
const source = (name) =>
  readFileSync(`scripts/figma/${name}.js`, "utf8")
    .replaceAll("\r\n", "\n")
    .replace(/^(\/\/.*\n)+/, "");

const all = JSON.parse(readFileSync("packages/tokens/dist/figma.json", "utf8"));
if (!all[theme]) {
  console.error(`There is no theme "${theme}". There is ${Object.keys(all).join(" and ")}.`);
  process.exit(1);
}
const groupOf = ({ name }) => name.split("/")[0];
const unknown = only.filter((group) => !all[theme].variables.some((v) => groupOf(v) === group));
if (unknown.length) {
  console.error(`There is no group ${unknown.join(", ")}. There is ${[...new Set(all[theme].variables.map(groupOf))].join(", ")}.`);
  process.exit(1);
}
const { variables, effects, texts } = only.length
  ? { variables: all[theme].variables.filter((v) => only.includes(groupOf(v))), effects: [], texts: [] }
  : all[theme];

// An agent has to pass all of this on, so what a group shares is said once, and a color is its hex.
const hex = (value) =>
  value
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")
    .replace(/ff$/, "");
const lines = [];
let last = "";
for (const { in: collection, name, type, scopes, css, value, to, about = "" } of variables) {
  const [group, own] = name.split("/"),
    follows = css.includes(", var(");
  const cssStart = /^var\((--[a-z\d]+-)/.exec(css)[1] + (group === "palette" ? "raw" : group.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`));
  const head = `#${[collection, group, type, scopes.join(","), cssStart, follows ? 1 : ""].join("|")}`;
  if (head !== last) lines.push((last = head));
  lines.push(`${own}${to ? `>${to}` : `=${type === "COLOR" ? hex(value) : value}`}${about && `|${about}`}`);
}

const list = lines.join("\n").replace(/[\\`$]/g, "\\$&");
const code = `const isCheck = ${isCheck};
const ONLY = ${JSON.stringify(only)};
const EFFECTS = ${JSON.stringify(effects)};
const TEXTS = ${JSON.stringify(texts.map((t) => [t.name, t.family, t.size, t.weight, t.line, t.letters]))};
const LINES = \`${list}\`;
${source("sync-tokens")}`;
write(`${isCheck ? "check" : "tokens"}.${theme}`, code, `${variables.length} variables, ${effects.length} shadows, ${texts.length} text styles`);
