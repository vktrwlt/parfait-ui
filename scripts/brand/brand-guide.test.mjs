// Brands made from a whole brand guide, in one file.
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, test } from "vitest";
import { guideFrom, saveGuide } from "./brand-guide.mjs";
import { extraColors, toneColors } from "./brand-colors.mjs";
import { ownColors, writeBrand } from "./brand.mjs";

const folder = mkdtempSync(join(tmpdir(), "guide-"));
afterAll(() => rmSync(folder, { recursive: true, force: true }));
cpSync("packages/tokens/src", folder, { recursive: true });
const json = (file) => JSON.parse(readFileSync(join(folder, file), "utf8")),
  hex = (file, name) => json(file).palette[name].$value.hex;
const file = join(folder, "brand-guide.json"),
  from = (guide, name) => {
    writeFileSync(file, typeof guide === "string" ? guide : JSON.stringify(guide));
    return guideFrom(file, name, folder);
  };
/** The two files that "Themes and density" shows. */
const [one, many] = [...readFileSync("apps/storybook/guides/foundations/Themes.mdx", "utf8").matchAll(/```json\n([\s\S]*?)```/g)]
  .map(([, code]) => JSON.parse(code))
  .filter((code) => code.main ?? code.brands);

test("the guide in the docs becomes a brand, with each color in its place", () => {
  const guide = from(one, "ocean");
  assert.deepEqual(guide.problems, []);
  saveGuide(guide, { folder });
  const brand = json("brand/ocean.tokens.json");
  assert.equal(hex("brand/ocean.tokens.json", "accent600"), one.main);
  assert.equal(hex("brand/ocean.tokens.json", "red600"), one.danger);
  assert.equal(brand.button.bgDanger.$value, "{bg.control}");
  assert.deepEqual([brand.font.heading.$value, brand.font.body.$value[0], brand.fontWeight.heading.$value], [["Georgia", "serif"], "Inter", 700]);
  assert.ok(brand.font.body.$value.includes("sans-serif"), "something shows until the font is there");
  assert.deepEqual(
    ["mark", "item", "control", "surface"].map((name) => brand.radius[name].$value.value),
    [4, 4, 4, 12],
  );
  assert.ok(Object.values(json("primitive.tokens.json").palette).some(({ $value }) => $value?.hex === one.extra.sand));
  assert.match(guide.said.join("\n"), /#ff7a00 +exactly that is sunset\d+/);
  // Again, with other values: they take the place of the first.
  saveGuide(from({ ...one, description: "Deep blue", extra: { sand: "#d9c29c" } }, "ocean"), { folder });
  assert.equal(Object.keys(json("primitive.tokens.json").palette).filter((name) => name.startsWith("sand")).length, 11);
  assert.equal(json("brand/ocean.tokens.json").$description, "Deep blue");
  saveGuide(from(one, "ocean"), { folder });
  assert.equal(json("brand/ocean.tokens.json").$description, "Deep blue", "a guide without one leaves it alone");
});

test("a new main color leaves the others of the guide alone", () => {
  const own = ownColors("ocean", folder);
  writeBrand({ name: "ocean", palette: { accent600: "#123456", ...own }, folder });
  assert.equal(hex("brand/ocean.tokens.json", "red600"), one.danger);
  assert.deepEqual(ownColors("ocean", folder), own);
});

test("the default brand changes only when the file names one", () => {
  const first = () => json("tokens.resolver.json").modifiers.brand.default,
    before = first();
  saveGuide(from({ brands: many.brands }), { folder });
  assert.equal(first(), before);
  saveGuide(from(many), { folder });
  assert.equal(first(), many.default);
});

test("a file can have several brands, which take the place of all", () => {
  saveGuide(from(many), { isOnly: true, folder });
  const { brand } = json("tokens.resolver.json").modifiers;
  assert.deepEqual([Object.keys(brand.contexts), brand.default], [Object.keys(many.brands), many.default]);
});

test("every mistake is named at once, and nothing is written", () => {
  const before = readFileSync(join(folder, "tokens.resolver.json"), "utf8");
  const { problems } = from(
    {
      mian: "#0b3d91",
      gray: "orange",
      buttons: "loud",
      fonts: { title: "X" },
      corners: { control: 20, surface: 4 },
      extra: { blue: "#00f", "Dark Sand": "#fff" },
    },
    "ocean",
  );
  for (const what of [
    /"mian" is nothing/,
    /"main" is missing/,
    /"gray" is "orange"/,
    /"buttons" is "loud"/,
    /"fonts" has "title"/,
    /"corners" go from small to large/,
    /There is a "blue" here/,
    /"Dark Sand" can't be/,
  ])
    assert.ok(
      problems.some((problem) => what.test(problem)),
      `${what}`,
    );
  for (const [guide, name, what] of [
    ["{ main", "ocean", /is not JSON/],
    [[], "ocean", /no brand in it/],
    [{ main: "#0a7cff" }, undefined, /Name the brand too/],
    [{ main: 7 }, "ocean", /"main" is 7/],
    [{ main: "#0a7cff", second: "#ff7a00" }, "ocean", /"second" is nothing a brand has.+"extra"/],
    [{ main: "#e2231a" }, "ocean", /looks like the red one that deletes. Say in "buttons"/],
    [{ brands: {} }, undefined, /each brand by its name/],
    [{ brands: { "My Brand": { main: "#0a7cff" } } }, undefined, /can't be the name of a brand/],
    [{ default: "b", brands: { a: { main: "#0a7cff" } } }, undefined, /none of the brands/],
    [{ main: "#0a7cff", brands: { a: { main: "#0a7cff" } } }, undefined, /beside "brands"/],
    [{ brands: { a: { mian: "" } } }, undefined, /^a: "mian"/],
  ])
    assert.match(from(guide, name).problems.join("\n"), what);
  assert.match(guideFrom("no-such-guide.json", "ocean").problems[0], /There is no file/);
  assert.equal(readFileSync(join(folder, "tokens.resolver.json"), "utf8"), before);
});

test("any color can be an extra one, or mean something", () => {
  for (const color of ["#ff7a00", "#ffcc00", "#0b3d91", "#e2231a", "#14b8a6", "#7a0019", "#f5a3cb", "#111111", "#ffffff", "#8a8a8a", "#00a651", "#fff3e0"]) {
    assert.ok(Object.values(extraColors("sand", color).palette).includes(color), `${color} is one of its own steps`);
    for (const tone of ["danger", "warning", "success", "info"]) assert.ok(toneColors(tone, color).palette, `${tone} ${color}`);
  }
});
