// What must be true of the colors of a brand. The build measures every brand with it, and `pnpm brand` each color it makes.
// It reads only the token files, so it also works before anything is built.
import { readFileSync } from "node:fs";
import { labOf, linear, ratio } from "./ratio.mjs";

const read = (file) => JSON.parse(readFileSync(new URL(`../../packages/tokens/src/${file}`, import.meta.url), "utf8"));
/** Which colors go on which, and how much they must differ: 4.5 for text, 3 for edges and icons (WCAG 2.2, AA). */
export const contrast = read("contrast.json");
/** What each component token follows until a brand changes it: { button: { bgPrimary: "bg.primary" } }. */
export const follows = Object.fromEntries(
  Object.entries(read("component.tokens.json"))
    .filter(([group]) => !group.startsWith("$"))
    .map(([group, names]) => [group, Object.fromEntries(Object.entries(names).flatMap(([name, { $value }]) => ($value ? [[name, $value.slice(1, -1)]] : [])))]),
);

/** How people see a color: all of them, and those with each kind of color blindness (Machado 2009, at its strongest). */
const eyes = {
  "most people": [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ],
  "people who can't see red": [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  "people who can't see green": [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  "people who can't see blue": [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};
/** In OKLab, where the same distance looks the same for any color. */
const seen = (hex, eye) =>
  labOf(
    eye.map((row) =>
      Math.min(
        1,
        Math.max(
          0,
          row.reduce((sum, x, i) => sum + x * linear(hex)[i], 0),
        ),
      ),
    ),
  );
const known = new Map();
/** From 0, the same, to 100, black and white. By who looks. It remembers, since a search for colors asks for the same two often. */
export function difference(a, b) {
  const pair = a + b;
  if (!known.has(pair))
    known.set(pair, Object.fromEntries(Object.entries(eyes).map(([who, eye]) => [who, 100 * Math.hypot(...seen(a, eye).map((x, i) => x - seen(b, eye)[i]))])));
  return known.get(pair);
}
/** Saving and deleting. */
export const apart = 10;

/**
 * Everything wrong with a brand, each as a sentence. `colorsOf("bg.page")` gives a color in light and in dark, and
 * `components` what each component token follows in this brand.
 */
export function problemsIn(colorsOf, components = follows) {
  const problems = [];
  const measure = (on, over, least, names) => {
    const both = [0, 1].map((i) => ratio(colorsOf(on)[i], colorsOf(over)[i]));
    if (Math.min(...both) < least)
      problems.push(
        `${names[1]} on ${names[0]} is ${both.map((n) => (Math.floor(n * 100) / 100).toFixed(2)).join(" in light and ")} in dark, and needs ${least}`,
      );
  };
  for (const { on, colors, least } of contrast)
    for (const color of colors) {
      measure(on, color, least, [on, color]);
      // The same two where a component has a color of its own.
      for (const [group, names] of Object.entries(follows))
        for (const [name, to] of Object.entries(names))
          if (to === on && !name.startsWith("border")) {
            // Pressed, a component can have a text of its own.
            const texts = Object.keys(names).filter((text) => names[text] === color),
              text = texts.find((t) => name.endsWith("Pressed") && t.endsWith("Pressed")) ?? texts[0];
            const now = [components[group][name], text ? components[group][text] : color];
            if (now[0] !== on || now[1] !== color) measure(now[0], now[1], least, [`${group}.${name}`, text ? `${group}.${text}` : color]);
          }
    }
  for (const [i, mode] of ["light", "dark"].entries())
    for (const [who, far] of Object.entries(difference(colorsOf(components.button.bgPrimary)[i], colorsOf(components.button.bgDanger)[i])))
      if (far < apart)
        problems.push(`in ${mode}, the main button and the one that deletes look alike to ${who}. They are ${far.toFixed(1)} apart, and need ${apart}`);
  return problems;
}
