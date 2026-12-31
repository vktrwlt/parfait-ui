// The checks in packages/tokens/plugin.mjs stop a build when a token file has a mistake. Each is tried here, on a copy.
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, test } from "vitest";
import { pathToFileURL } from "node:url";
import { build, defineConfig, Logger, parse } from "@terrazzo/parser";
import { systemTokens } from "../plugin.mjs";
import { cssName, defaultBrand, palettes, prefix, tokens, vars } from "../dist/index.js";

const folder = mkdtempSync(join(tmpdir(), "parfait-tokens-"));
afterAll(() => rmSync(folder, { recursive: true, force: true }));

const brand = "brand/second.tokens.json";
/** Changes one file in the copy. */
function change(file, from, to) {
  const path = join(folder, file),
    text = readFileSync(path, "utf8");
  assert.ok(text.includes(from), `${file} has no ${from}`);
  writeFileSync(
    path,
    text.replace(from, () => to),
  );
}
/** A copy of the files with two brands. Both have only greys and a main color, because the default one may set more. */
function copy() {
  cpSync("packages/tokens/src", folder, { recursive: true });
  const own = `brand/${defaultBrand}.tokens.json`,
    { $description, palette } = JSON.parse(readFileSync(join(folder, own), "utf8"));
  const plain = JSON.stringify(
    { $description, palette: Object.fromEntries(Object.entries(palette).filter(([name]) => /^(\$type|(gray|accent)\d+)$/.test(name))) },
    null,
    2,
  );
  for (const file of [own, brand]) writeFileSync(join(folder, file), plain);
  const list = join(folder, "tokens.resolver.json"),
    resolver = JSON.parse(readFileSync(list, "utf8"));
  resolver.modifiers.brand.contexts = { second: [{ $ref: brand }], [defaultBrand]: [{ $ref: own }] };
  writeFileSync(list, JSON.stringify(resolver, null, 2));
}
/** Builds the token files after one change, and gives what went wrong. */
async function changed(file, from, to) {
  copy();
  change(file, from, to);
  return (await built()).problem;
}
/** Builds the copy, and gives what it exports. */
async function built() {
  const cwd = pathToFileURL(`${folder}/`),
    logger = new Logger({ level: "silent" });
  const config = defineConfig(
    { tokens: ["./tokens.resolver.json"], outDir: "./dist/", alphabetize: false, plugins: [systemTokens({ prefix: "parfait" })] },
    { cwd, logger },
  );
  try {
    const filename = new URL("tokens.resolver.json", cwd);
    const parsed = await parse([{ filename, src: readFileSync(filename, "utf8") }], { config, logger, req: async (url) => readFileSync(url, "utf8") });
    const { outputFiles } = await build(parsed.tokens, { ...parsed, config, logger });
    const { contents } = outputFiles.find((file) => file.filename === "index.js");
    return { problem: "", ...(await import(`data:text/javascript,${encodeURIComponent(contents)}`)) };
  } catch (error) {
    return { problem: error.message };
  }
}

test("the token files build as they are", async () => assert.equal(await changed("tokens.resolver.json", "2025.10", "2025.10"), ""));

const { accent600 } = palettes[defaultBrand];
/** More in the file of a brand. */
const more = (what) => ['"palette": {', `${what}, "palette": {`];

for (const [mistake, file, from, to, message] of [
  ["a color missing in one mode", "theme/dark.tokens.json", '"muted": { "$value": "{palette.gray400}" },', "", /fg\.muted is in light, and missing in dark/],
  [
    "a size missing in one density",
    "density/comfortable.tokens.json",
    '"controlSm": {',
    '"controlTiny": {',
    /controlSm is in compact, and missing in comfortable/,
  ],
  ["a hex that isn't the same color", brand, `"hex": "${accent600}"`, '"hex": "#1f6b5c"', /palette\.accent600: "hex" and "components"/],
  [
    "a semantic color of its own",
    "theme/dark.tokens.json",
    '"{palette.gray900}"',
    '{ "colorSpace": "srgb", "components": [0, 0, 0] }',
    /bg\.page has a color of its own/,
  ],
  ["a component that skips a tier", "component.tokens.json", "{bg.primary}", "{palette.accent600}", /button\.bgPrimary points at palette\.accent600/],
  [
    "a token that doesn't say what it is for",
    "component.tokens.json",
    ', "$description": "The button that deletes."',
    "",
    /button\.bgDanger doesn't say what it is for/,
  ],
  ["a size that doesn't say what it is for", "density/normal.tokens.json", '"$description": "One day."', '"$description": " "', /calendar\.size doesn't say/],
  ["a name that doesn't exist", "component.tokens.json", "{bg.primary}", "{bg.primry}", /bg\.primry/],
  ["a brand color nothing uses", brand, '"accent600"', '"accent601"', /accent601 is nothing a brand can set/],
  [
    "a brand that changes a color by purpose",
    brand,
    ...more('"bg": { "page": { "$type": "color", "$value": "{palette.red50}" } }'),
    /bg\.page is nothing a brand can set/,
  ],
  [
    "a brand that changes the size of a component",
    brand,
    ...more('"tabs": { "padding": { "$type": "dimension", "$value": "{inset.surface}" } }'),
    /tabs\.padding is nothing a brand can set/,
  ],
  [
    "a brand with a value of its own in a component",
    brand,
    ...more('"button": { "radius": { "$type": "dimension", "$value": { "value": 3, "unit": "px" } } }'),
    /button\.radius has a value of its own/,
  ],
  [
    "a brand with larger corners inside than outside",
    brand,
    ...more('"radius": { "$type": "dimension", "control": { "$value": { "value": 20, "unit": "px" } } }'),
    /radius\.surface is smaller than radius\.control/,
  ],
  [
    "a brand with a name that can't be in CSS",
    "tokens.resolver.json",
    '"second": [',
    '"My Brand": [{ "$ref": "brand/second.tokens.json" }], "second": [',
    /My Brand: name a brand in small letters/,
  ],
  [
    "a shade that is lighter than the number before it",
    "primitive.tokens.json",
    '"components": [0.9961, 0.6078, 0.5843], "hex": "#fe9b95"',
    '"components": [1, 1, 1], "hex": "#ffffff"',
    /red200 is not darker than palette\.red100/,
  ],
  ["a color between two steps", "primitive.tokens.json", '"green400"', '"green425"', /green425 is not on the color scale/],
  [
    "a half step nothing uses",
    "primitive.tokens.json",
    '"blue900": {',
    '"blue850": { "$value": { "colorSpace": "srgb", "components": [0.1137, 0.2314, 0.349], "hex": "#1d3b59" } },\n    "blue900": {',
    /blue850 is used by nothing/,
  ],
  ["a hue without one of its steps", "primitive.tokens.json", '"green400"', '"green450"', /palette\.green400 is missing/],
  ["a brand without one of its steps", brand, '"accent400"', '"accent0"', /palette\.accent400 is missing/],
  ["screen widths out of order", "primitive.tokens.json", '"value": 768', '"value": 600', /screen\.md is not wider than screen\.sm/],
  [
    "a size that is not a step",
    "density/comfortable.tokens.json",
    '"{space.5}"',
    '{ "value": 18, "unit": "px" }',
    /inset\.input in comfortable is not on the scale/,
  ],
  [
    "a height that is a step of space",
    "density/comfortable.tokens.json",
    '"{sizing.13}"',
    '"{space.12}"',
    /size\.controlMd in comfortable is not on the scale/,
  ],
])
  test(`${mistake} stops the build`, async () => assert.match(await changed(file, from, to), message));

test("a brand can set its fonts, corners and components, and others don't notice", async () => {
  copy();
  const before = await built();
  assert.equal(before.problem, "");
  change(
    brand,
    ...more(
      '"font": { "$type": "fontFamily", "heading": { "$value": ["Georgia", "serif"] } }, "button": { "radius": { "$type": "dimension", "$value": "{radius.round}" } }',
    ),
  );
  const after = await built();
  assert.equal(after.problem, "");
  const [font, corners] = [cssName("font", "heading"), cssName("button", "radius")];
  assert.match(after.brandValues.second[font], /Georgia/);
  assert.equal(after.brandComponents.second.button.radius, "radius.round");
  assert.equal(after.brandComponents[defaultBrand].button.radius, before.brandComponents[defaultBrand].button.radius);
  // Each brand turns on its own value, and turns off that of the others.
  for (const name of [font, corners])
    assert.ok(after.brandStyles[name].includes(`var(--${prefix}-brand-second, ${after.brandValues.second[name]})`), after.brandStyles[name]);
  assert.equal(after.brandVars.second[`--${prefix}-brand-second`], "initial");
  assert.equal(after.brandVars[defaultBrand][`--${prefix}-brand-second`], " ");
  // What everything else reads is as it was.
  for (const name of ["tokens", "vars", "themeStyles", "component"]) assert.deepEqual(after[name], before[name], name);
});

test("a name has its parts in the order that Foundations/Tokens gives", () => {
  // What it is for, how much it stands out, then the state.
  const order = /^(?:[a-z]+(?:[A-Z][a-z]+)*?)?(?:Subtle|Strong)?(?:Selected)?(?:Hovered|Pressed)?$/;
  const words = /Subtle|Strong|Selected|Hovered|Pressed/;
  for (const [group, names] of Object.entries(vars))
    for (const name of Object.keys(names)) {
      assert.doesNotMatch(name, /Active|Hover$|Press$/, `${group}.${name}: the states are Selected, Hovered and Pressed`);
      const [purpose] = name.split(words),
        rest = name.slice(purpose.length);
      assert.ok(order.test(`a${rest}`), `${group}.${name} has its parts in another order`);
      if (/^on[A-Z]/.test(name)) {
        assert.equal(group, "fg", `${group}.${name}: only fg has \`on\``);
        const fill = name[2].toLowerCase() + name.slice(3);
        assert.ok(fill in vars.bg, `fg.${name} stands on bg.${fill}, which doesn't exist`);
      }
    }
});

test("the page about tokens explains every group", () => {
  const page = readFileSync("apps/storybook/guides/foundations/Tokens.mdx", "utf8");
  const properties = page.slice(page.indexOf("### Properties"), page.indexOf("### Words"));
  for (const group of Object.keys(tokens))
    if (!["space", "sizing"].includes(group)) assert.ok(properties.includes(`\`${group}\``), `${group} is not under "Properties"`);
});
