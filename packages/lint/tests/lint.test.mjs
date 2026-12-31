import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it, test } from "vitest";
import { ESLint, RuleTester } from "eslint";
import { themeChanges } from "../dist/changes.js";
import plugin, { recommended } from "../dist/index.js";
import { defaultBrand, palettes } from "../../tokens/dist/index.js";
import { ratio } from "../../../scripts/utils/ratio.mjs";

RuleTester.describe = describe;
RuleTester.it = it;
const tester = new RuleTester({ languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } } });
const { accent600: main } = palettes[defaultBrand];
const imp = 'import { Button, Dialog, Field } from "@parfait-ui/react";';

tester.run("no-raw-colors", plugin.rules["no-raw-colors"], {
  valid: [
    '<div style={{ color: "var(--parfait-fg-default)" }} />',
    '<div style={{ background: "transparent", color: "inherit", fill: "currentColor" }} />',
    '<div style={{ color: "var(--brand-red)" }} />',
    '<a href="#fff">white</a>',
    '<div style={{ gridArea: "red", fontFamily: "Gold" }} />',
    '<div className="p-[12px] red" />',
    '<div style={{ background: "url(/img/red.png)", fill: "url(#fade)" }} />',
  ],
  invalid: [
    {
      code: `<div style={{ backgroundColor: "${main.toUpperCase()}" }} />`,
      errors: [{ messageId: "match", data: { color: main.toUpperCase(), token: "var(--parfait-bg-accent)" } }],
    },
    { code: `<div style={{ color: "${main}" }} />`, errors: [{ messageId: "match", data: { color: main, token: "var(--parfait-fg-accent)" } }] },
    { code: `<div style={{ borderColor: "${main}" }} />`, errors: [{ messageId: "match", data: { color: main, token: "var(--parfait-border-accent)" } }] },
    { code: `<div className="bg-[${main}]" />`, errors: [{ messageId: "match", data: { color: main, token: "var(--parfait-bg-accent)" } }] },
    { code: '<div style={{ color: "#fff" }} />', errors: [{ messageId: "match" }] },
    { code: '<div style={{ background: "url(/a.png) #abcdef" }} />', errors: [{ messageId: "raw" }] },
    { code: '<div style={{ border: "1px solid #abcdef" }} />', errors: [{ messageId: "raw" }] },
    { code: "<div style={{ boxShadow: `0 0 4px rgb(0 0 0 / 0.2)` }} />", errors: [{ messageId: "shadow" }] },
    { code: '<div style={{ backgroundColor: on ? "white" : "black" }} />', errors: [{ messageId: "raw" }, { messageId: "raw" }] },
    { code: '<div style={{ color: "var(--x, #123456)" }} />', errors: [{ messageId: "raw" }] },
    { code: '<div className="p-2 bg-[#123456]" />', errors: [{ messageId: "raw" }] },
  ],
});

tester.run("prefer-components", plugin.rules["prefer-components"], {
  valid: [
    `${imp} <Button>Save</Button>`,
    '<div style={{ display: "none" }} />',
    '<a id="top" />',
    "<p>Hi</p>",
    '<input type="hidden" />',
    "<input type={kind} />",
    '<Menu role="dialog" />',
  ],
  invalid: [
    "<progress />",
    "<hr />",
    "<img />",
    "<details />",
    '<input type="range" />',
    '<input type="file" />',
    '<input type="number" />',
    "<button />",
    "<input />",
    '<input type="email" />',
    '<input type={"password"} />',
    "<dialog />",
    "<select />",
    "<textarea />",
    "<table />",
    "<h2>Hi</h2>",
    '<a href="/x">x</a>',
    '<input type="checkbox" />',
    '<input type="radio" />',
    '<div style={{ display: "flex" }} />',
    '<ul style={{ display: "grid" }} />',
    '<div role="button" />',
    '<div role="dialog" />',
  ].map((code) => ({ code, errors: [{ messageId: "use" }] })),
});

tester.run("no-theme-changes", plugin.rules["no-theme-changes"], {
  valid: [
    '<div style={{ color: "var(--parfait-fg-default)", "--row": "var(--parfait-size-row)" }} />',
    '<div style={{ "--orders-planner-bg": "red" }} />',
    "const css = `.shift { background: var(--parfait-bg-subtle); --mine: var(--parfait-gap-content); }`;",
    'el.style.setProperty("--orders-width", "2px")',
    'const { "--parfait-bg-page": page } = tokens;',
    'getComputedStyle(el).getPropertyValue("--parfait-bg-page")',
  ],
  invalid: [
    '<div style={{ "--parfait-bg-primary": "red" }} />',
    '<div style={{ ["--parfait-bg-primary"]: "red" }} />',
    "<div style={{ [`--parfait-bg-${name}`]: value }} />",
    'style({ vars: { "--parfait-card-radius": "2px" } })',
    'el.style.setProperty("--parfait-bg-primary", "red")',
    "const css = `:root { --parfait-bg-primary: red; }`;",
    'const css = ".a{--parfait-gap-content:0}";',
  ].map((code) => ({ code, errors: [{ messageId: "changed" }] })),
});

const own = (groups, names = "palette, core") => `import { ${names} } from "@parfait-ui/react/tokens"; const planner = defineTokens("planner", { ${groups} });`;
const [quiet, loud] = ["{ light: palette.blue700, dark: palette.blue300 }", "{ light: palette.blue500, dark: palette.blue500 }"];
const tint = "{ light: palette.blue50, dark: palette.blue900 }";
tester.run("readable-tokens", plugin.rules["readable-tokens"], {
  valid: [
    own(`bg: { night: ${tint} }, fg: { night: ${quiet} }`),
    own(`bg: { day: core.bg.subtle }, fg: { day: core.fg.muted }`),
    // No text is named after it, so it is only a fill.
    own(`bg: { night: ${loud} }`),
    own(`border: { night: anything }, size: { row: scale[11] }`),
    // As in the system, text on a solid fill is `on…`, and the one with its name stands on the page.
    own(`bg: { night: { light: palette.blue700, dark: palette.blue300 } }, fg: { onNight: { light: palette.white, dark: palette.gray900 }, night: ${quiet} }`),
    // A state with a text of its own.
    own(
      `bg: { night: ${tint}, nightPressed: { light: palette.blue200, dark: palette.blue700 } }, fg: { night: ${quiet}, nightPressed: { light: palette.blue800, dark: palette.blue50 } }`,
    ),
    own(`bg: { night: { light: p["blue50"], dark: p.blue900 } }, fg: { night: { light: p.blue700, dark: p.blue300 } }`, "palette as p"),
  ],
  invalid: [
    { code: own(`bg: { night: ${tint} }, fg: { night: ${loud} }`), errors: [{ message: /fg\.night on bg\.night is .+ in light mode/ }] },
    {
      code: own(`bg: { night: ${tint}, nightHovered: { light: palette.blue100, dark: palette.blue700 } }, fg: { night: ${quiet} }`),
      errors: [{ message: /fg\.night on bg\.nightHovered is [23]\.\d+ to 1 in dark mode.+needs 4\.5\. Take a lighter text/ }],
    },
    { code: own(`fg: { night: ${loud} }`), errors: [{ message: /fg\.night on our bg\.(page|default)/ }] },
    {
      code: own(`bg: { brand: { light: palette.accent200, dark: palette.accent900 } }, fg: { brand: { light: palette.accent500, dark: palette.accent300 } }`),
      errors: [{ message: /in light mode with the brand \w+/ }],
    },
    { code: own("bg: { night: blue }"), errors: [{ messageId: "unknown" }] },
    { code: own("bg: { ...others }"), errors: [{ messageId: "unknown" }] },
    { code: own("bg: { night: { light: palette.blue50, dark: other.blue900 } }"), errors: [{ messageId: "unknown" }] },
  ],
});

test("the pairs that the docs promise work in every hue and brand", () => {
  const table = readFileSync("apps/storybook/guides/product-patterns/OwnTokens.mdx", "utf8").matchAll(/^\| (Light|Dark)[^|]*\| (\d+) \| ([\d, ]+) \|$/gm);
  const pairs = [...table].flatMap(([, mode, text, fills]) => fills.split(", ").map((fill) => ({ mode: mode.toLowerCase(), text, fill: fill.trim() })));
  assert.ok(pairs.length >= 8);
  for (const [brand, colors] of Object.entries(palettes))
    for (const hue of new Set(Object.keys(colors).map((name) => name.replace(/\d+$/, ""))))
      if (hue !== "white")
        for (const { mode, text, fill } of pairs)
          assert.ok(ratio(colors[hue + text], colors[hue + fill]) >= 4.5, `${hue}${text} on ${hue}${fill}, for ${mode}, in ${brand}`);
});

test("the CSS of an app is checked too, by file and line", () => {
  const css = (...folders) => spawnSync(process.execPath, ["packages/lint/dist/css.js", ...folders], { encoding: "utf8" });
  const wrong = css("packages/lint/tests/fixtures/theme-changes.css");
  assert.equal(wrong.status, 1);
  assert.deepEqual(
    [...wrong.stderr.matchAll(/theme-changes\.css:(\d+) {2}(--[\w-]+)/g)].map(([, line, name]) => `${line} ${name}`),
    ["3 --parfait-bg-primary", "7 --parfait-card-radius", "7 --parfait-gap-content", "10 --parfait-bg-page"],
  );
  assert.equal(css("apps").status, 0);
  assert.equal(css().status, 2);
});

test("the setups that apps use find mistakes in every kind of file, with all rules", async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: [recommended] });
  for (const name of ["Bad.jsx", "Bad.tsx", "bad.js", "bad.mjs"]) {
    const [{ messages }] = await eslint.lintText('export const Bad = () => <button style={{ color: "#ff0000" }}>x</button>;\n', { filePath: `src/${name}` });
    assert.deepEqual(messages.map(({ ruleId }) => ruleId).sort(), ["parfait/no-raw-colors", "parfait/prefer-components"], name);
  }
  const { rules } = JSON.parse(readFileSync("packages/lint/oxlint.json", "utf8"));
  assert.deepEqual(rules, recommended.rules);
  assert.deepEqual([...new Set(Object.values(rules))], ["warn"], "an app with old code can start");
  assert.deepEqual(
    Object.keys(rules),
    Object.keys(plugin.rules).map((name) => `parfait/${name}`),
  );
});

test("an address or an inlined font hides no change after it", () => {
  const change = ":root{--parfait-bg-primary:red}";
  for (const url of ["//cdn.x/y.png", '"//cdn.x/y.png"', "data:font/woff2;base64,AA+//BB///C=", "https://x.y/z.png"])
    for (const isPlain of [true, false]) assert.equal(themeChanges(`a{background:url(${url})}${change}`, isPlain).length, 1, `${url}, ${isPlain}`);
  assert.equal(themeChanges(`// ${change}\n/* ${change} */`).length, 0);
  assert.deepEqual(
    themeChanges(`/* a\n*/\n${change}`, true).map(({ line }) => line),
    [3],
  );
});

tester.run("no-restyled-components", plugin.rules["no-restyled-components"], {
  valid: [
    `${imp} <Button style={{ width: "100%", alignSelf: "end" }} />`,
    'import { Button } from "other"; <Button style={{ color: "inherit" }} />',
    "<div style={{ padding: 8 }} />",
  ],
  invalid: [
    {
      code: 'import { Text } from "@parfait-ui/react"; <Text style={{ marginTop: 8 }} />',
      errors: [{ message: /Don't set marginTop on Text.*`gap` of a `Stack`/ }],
    },
    { code: 'import { Card } from "@parfait-ui/react"; <Card style={{ padding: 0 }} />', errors: [{ message: /Use its props: padding/ }] },
    { code: 'import { Box } from "@parfait-ui/react"; <Box style={{ padding: 0 }} />', errors: [{ message: /Use its props: padding, bg/ }] },
    { code: `${imp} <Button style={{ background: "none", padding: 4 }} />`, errors: [{ message: /background, padding on Button.*appearance/ }] },
    { code: 'import { Button as B } from "@parfait-ui/react"; <B style={{ borderRadius: 0 }} />', errors: 1 },
    // Loaded one by one.
    { code: 'import { Button } from "@parfait-ui/react/button"; <Button style={{ color: "red" }} />', errors: [{ message: /color on Button/ }] },
    { code: `${imp} <Field.Input style={{ "fontSize": 20 }} />`, errors: [{ message: /on Field\.Input/ }] },
  ],
});

const root = fileURLToPath(new URL("../../..", import.meta.url));
const oxlint = (...args) =>
  spawnSync(process.execPath, [join(root, "node_modules/oxlint/bin/oxlint"), "--format=json", ...args], { cwd: root, encoding: "utf8" });

test("oxlint reports the mistakes in a TypeScript file", () => {
  const r = oxlint("--no-ignore", "-c", "packages/lint/tests/fixtures/oxlintrc.json", "packages/lint/tests/fixtures/mistakes.tsx");
  const { diagnostics } = JSON.parse(r.stdout);
  const count = (rule) => diagnostics.filter((d) => d.code.includes(rule)).length;
  assert.ok(diagnostics.every(({ severity }) => severity === "warning") && r.status === 0, r.stdout);
  assert.deepEqual([count("no-raw-colors"), count("prefer-components"), count("no-restyled-components")], [2, 2, 2]);
});

test("our own examples, stories and test app follow the rules", () => {
  const r = oxlint("packages/react", "apps");
  const { diagnostics } = JSON.parse(r.stdout);
  assert.deepEqual(
    // Without a code it is no rule, but a file that other tests, running beside this one, made and deleted.
    diagnostics.filter((d) => d.code?.startsWith("parfait")).map((d) => `${d.filename}: ${d.message}`),
    [],
  );
});
