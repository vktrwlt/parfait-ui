// Brands made from one color, with `pnpm brand`.
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, test } from "vitest";
import { brandColors, looks } from "./brand-colors.mjs";
import { buttonsOf, choices, hexFrom, sayWhat, withLook, writeBrand } from "./brand.mjs";
import { defaultBrand, palettes } from "../../packages/tokens/dist/index.js";
import { ratio } from "../utils/ratio.mjs";

const folder = mkdtempSync(join(tmpdir(), "brand-"));
afterAll(() => rmSync(folder, { recursive: true, force: true }));

for (const [what, hex] of [
  ["purple", "#7046dc"],
  ["a bright blue", "#0a7cff"],
  ["navy", "#0b1f4b"],
  ["green", "#00a651"],
  ["dark green", "#00704a"],
  ["teal", "#14b8a6"],
  ["pink", "#ec4899"],
  ["brown", "#6f4e37"],
  ["black", "#111111"],
  ["grey", "#6b7280"],
])
  test(`${what} becomes a brand with every step, from light to dark`, () => {
    // It has already passed every check of the build: contrast, and a main button that looks nothing like deleting.
    const { palette, problem } = brandColors(hex);
    assert.equal(problem, undefined);
    assert.deepEqual(
      Object.keys(palette).sort(),
      Object.keys(palettes[defaultBrand])
        .filter((name) => /^(gray|accent)\d/.test(name))
        .sort(),
    );
    const onWhite = Object.entries(palette)
      .filter(([name]) => name.startsWith("accent"))
      .sort(([a], [b]) => a.slice(6) - b.slice(6))
      .map(([, color]) => ratio(color, "#ffffff"));
    onWhite.forEach((r, i) => assert.ok(!i || r > onWhite[i - 1], `step ${i}`));
  });

test("a color stays exactly as it is where it can", () => {
  assert.equal(brandColors("#7046dc").palette.accent600, "#7046dc");
  assert.equal(brandColors("#00b8d4").palette.accent300, "#00b8d4", "too bright for white text, so it is the button of dark mode");
  assert.match(sayWhat("#00b8d4", brandColors("#00b8d4")), /close to #00b8d4, because white text can't be read on it.*exactly #00b8d4/);
});

for (const hex of ["#e2231a", "#ff6a00", "#ff385c", "#c8102e", "#ffcc00", "#a4c639"])
  test(`${hex} is a brand once the main button or the one that deletes gives way`, () => {
    const none = brandColors(hex);
    assert.match(none.problem, /looks like the red one that deletes/);
    assert.match(sayWhat(hex, none), /black-main .+\n {2}quiet-delete /);
    for (const name of Object.keys(choices)) {
      const button = looks[name];
      const made = brandColors(hex, button);
      assert.equal(made.problem, undefined, name);
      assert.match(sayWhat(hex, made, button), name === "black-main" ? /^The main button is black/ : /Buttons that delete are white/);
    }
  });

test("a red stays exactly as it is where white text can be read on it", () =>
  assert.equal(brandColors("#c8102e", looks["quiet-delete"]).palette.accent600, "#c8102e"));

test("a color can be written without its #, and in three", () => {
  assert.deepEqual(["0A7CFF", "#0a7cff", "#07f", "blue", "#12345", undefined].map(hexFrom), ["#0a7cff", "#0a7cff", "#0077ff", undefined, undefined, undefined]);
});

test("new colors leave the font and corners of a brand alone, and one brand can take the place of all", () => {
  cpSync("packages/tokens/src", folder, { recursive: true });
  const json = (file) => JSON.parse(readFileSync(join(folder, file), "utf8")),
    file = "brand/ocean.tokens.json";
  writeBrand({ name: "ocean", palette: brandColors("#0a7cff").palette, description: "Blue", folder });
  assert.equal(json("tokens.resolver.json").modifiers.brand.default, defaultBrand);
  const font = { $type: "fontFamily", heading: { $value: ["Georgia", "serif"] } };
  writeFileSync(join(folder, file), JSON.stringify({ ...json(file), font }));
  // A look of its buttons takes the place of another, and leaves the corners.
  writeFileSync(join(folder, file), JSON.stringify({ ...json(file), button: { radius: { $type: "dimension", $value: "{radius.round}" } } }));
  for (const look of ["quiet-delete", "black-main"]) {
    writeBrand({ name: "ocean", palette: brandColors("#0a7cff").palette, look, folder });
    assert.deepEqual(buttonsOf("ocean", folder), { radius: "radius.round", ...looks[look] });
  }
  assert.deepEqual(withLook(buttonsOf("ocean", folder)), buttonsOf("ocean", folder), "new colors alone keep it");
  const { palette } = brandColors("#0c808d");
  writeBrand({ name: "ocean", palette, description: "Not used", folder });
  assert.deepEqual([json(file).font, json(file).$description, json(file).palette.accent600.$value.hex], [font, "Blue", palette.accent600]);
  writeBrand({ name: "acme", palette, description: "Teal", isOnly: true, folder });
  const { brand } = json("tokens.resolver.json").modifiers;
  assert.deepEqual([brand.default, Object.keys(brand.contexts), existsSync(join(folder, file))], ["acme", ["acme"], false]);
});
