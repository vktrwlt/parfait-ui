// What the page says about the system, asked from the system itself while the page is built: numbers, token files, and the
// answers of the lookup server and the lint rules. So the page can't claim something that is no longer true.
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { Linter } from "eslint";

const root = new URL("../../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8").replaceAll("\r\n", "\n");
const found = (value, what) =>
  value ||
  (() => {
    throw new Error(`The marketing page needs ${what}. Change apps/site/facts.mjs`);
  })();
/** One line of a token file, without what only tools read. */
const token = (file, name) =>
  found(
    read(`packages/tokens/src/${file}`)
      .split("\n")
      .find((line) => line.trim().startsWith(`"${name}":`)),
    `${name} in ${file}`,
  )
    .trim()
    .replace(/,$/, "");

/** The first sentences of a point in a guide, without its markup. */
const bullet = (file, start, sentences = 2) =>
  found(
    read(file)
      .split("\n")
      .find((line) => line.replaceAll("**", "").startsWith(`- ${start}`)),
    `"${start}" in ${file}`,
  )
    .replaceAll("**", "")
    .slice(2)
    .split(/(?<=\.) (?=[A-Z])/)
    .slice(0, sentences)
    .join(" ");

const mistakeIn = (color) => `<button
  style={{ background: "${color}" }}
  onClick={save}
>
  Save
</button>`;

async function ask(calls) {
  const client = new Client({ name: "site", version: "1.0.0" });
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [fileURLToPath(new URL("packages/mcp/dist/cli.js", root))],
      cwd: fileURLToPath(new URL(".", import.meta.url)),
    }),
  );
  try {
    const { tools } = await client.listTools();
    const answers = [];
    for (const { need, component } of calls) {
      const text = async (name, args) => (await client.callTool({ name, arguments: args })).content[0].text;
      const [first] = (await text("find_component", { need })).split("\n\n");
      if (!first.startsWith(`${component}:`)) throw new Error(`The marketing page expects ${component} for "${need}". The lookup server says: ${first}`);
      const [, avoid] = /## Avoid\n([\s\S]*?)\n\n/.exec(await text("get_component", { name: component })) ?? [];
      answers.push({ need, component, found: first, avoid: found(avoid, `what to avoid with ${component}`) });
    }
    const decisions = (await client.callTool({ name: "get_decisions", arguments: { component: "MultiSelect" } })).content[0].text;
    const decision = found(
      decisions.split(/\n\n(?=#)/).find((text) => text.includes("not on focus")),
      "the decision about lists that open on a press",
    );
    return { tools: tools.length, answers, decision };
  } finally {
    await client.close();
  }
}

async function collect() {
  const data = JSON.parse(read("packages/react/docs/data.json"));
  const { default: plugin } = await import(new URL("packages/lint/dist/index.js", root).href);
  const inTier = (tier) =>
    Object.values(data.tokens)
      .flat()
      .filter((t) => t.tier === tier).length;
  const { brandInfo: brands } = await import(new URL("packages/tokens/dist/index.js", root).href);
  const { default: brand, contexts } = JSON.parse(read("packages/tokens/src/tokens.resolver.json")).modifiers.brand,
    ofBrand = contexts[brand][0].$ref;
  const raws = new Set(
    ["primitive.tokens.json", ofBrand]
      .flatMap((file) => Object.keys(JSON.parse(read(`packages/tokens/src/${file}`)).palette))
      .filter((name) => !name.startsWith("$")),
  ).size;
  const { tools, answers, decision } = await ask([
    { need: "ask before deleting a project", component: "Dialog" },
    { need: "choose first and last day of a trip", component: "DatePicker" },
    { need: "turn notifications on or off right away", component: "Switch" },
  ]);
  const mistake = mistakeIn(JSON.parse(read(`packages/tokens/src/${ofBrand}`)).palette.accent600.$value.hex);
  const messages = new Linter().verify(
    mistake,
    [
      {
        files: ["**/*.jsx"],
        languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
        plugins: { parfait: plugin },
        rules: { "parfait/no-raw-colors": "error", "parfait/prefer-components": "error" },
      },
    ],
    "save.jsx",
  );
  return {
    package: JSON.parse(read("packages/react/package.json")).name,
    components: data.components.length,
    tools,
    tiers: { primitive: inTier("primitive") + raws, semantic: inTier("semantic"), component: inTier("component") },
    brands,
    defaultBrand: brand,
    brandFile: ofBrand,
    chain: {
      raw: token(ofBrand, "accent600").replace(/"colorSpace".*?"hex"/, '"hex"'),
      purpose: token("theme/light.tokens.json", "primary"),
      component: token("component.tokens.json", "bgPrimary"),
      style: found(/^ *primary: colors\(.*$/m.exec(read("packages/styles/src/button.css.ts"))?.[0], "the main button in button.css.ts")
        .trim()
        .replace(/\((.*)\),$/, (_, colors) => `(\n  ${colors.replaceAll(", ", ",\n  ")},\n),`),
    },
    answers,
    mistake,
    note: found(
      /^ *\{\n *scenario: "Two `primary` buttons[\s\S]*?\n *\},/m.exec(read("packages/react/src/Button/Button.metadata.ts"))?.[0],
      "a note of Button",
    ).replace(/^ {6}/gm, ""),
    messages: messages.map((m) => m.message),
    foundations: readdirSync(new URL("apps/storybook/guides/foundations", root)).length,
    decisions: data.decisions.length,
    decision,
    rules: ["Buttons side by side are", "One solid `primary` button per view", "What opens stands 8px"]
      .map((start) => bullet("CLAUDE.md", start, 1))
      .join("\n\n"),
    belongs: ["It is needed", "It is new", "It is general", "It is settled", "It can be finished"]
      .map((start) => bullet("apps/storybook/guides/governance/Contributing.mdx", start))
      .join("\n\n"),
    steps: found(/## Finishing a component\n([\s\S]*)/.exec(read("CLAUDE.md"))?.[1].match(/^\d+\. /gm)?.length, "the steps to finish a component in CLAUDE.md"),
  };
}

/** `import facts from "virtual:facts"` */
export function facts() {
  let made;
  return {
    name: "facts",
    resolveId: (id) => (id === "virtual:facts" ? "\0facts" : undefined),
    load: async (id) => (id === "\0facts" ? `export default ${JSON.stringify(await (made ??= collect()))}` : undefined),
  };
}
