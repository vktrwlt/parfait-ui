// What must be true of the colors: how much those that go together differ, measured in every brand and mode.
import { brandComponents, brands, cssName, tokens } from "../../packages/tokens/dist/index.js";
import { notes, purposes, tiers } from "../../packages/tokens/dist/about.js";
import { apart, contrast, difference, problemsIn } from "../utils/color-checks.mjs";
import { ratio } from "../utils/ratio.mjs";

export { apart, cssName, difference, notes, purposes, ratio, tiers };
const pairOf = (value) => /^light-dark\((.+), ((?:#|rgb).+)\)$/.exec(value)?.slice(1);

const colorsOf = (path, colors = tokens) =>
  pairOf(colors[path.split(".")[0]]?.[path.split(".")[1]] ?? "") ??
  (() => {
    throw new Error(`contrast: there is no color ${path}`);
  })();
for (const [brand, colors] of Object.entries(brands)) {
  const [problem] = problemsIn((path) => colorsOf(path, colors), brandComponents[brand]);
  if (problem) throw new Error(`${brand}: ${problem}. \`pnpm brand\` makes colors that pass, from one color`);
}

/** Rounded down, so 4.499 never reads as 4.5. */
const down = (n) => Math.floor(n * 100) / 100;
export const measured = contrast.flatMap(({ colors, ...rest }) =>
  colors.map((color) => {
    const [on, over] = [colorsOf(rest.on), colorsOf(color)];
    const [inLight, inDark] = on.map((c, i) => ratio(c, over[i]));
    if (Math.min(inLight, inDark) < rest.least)
      throw new Error(`${color} on ${rest.on} is ${down(inLight)} in light and ${down(inDark)} in dark, and needs ${rest.least}: ${rest.for}`);
    return { color, ...rest, light: down(inLight), dark: down(inDark) };
  }),
);
