// Makes the steps of every color of a brand: its greys and main color from one color, and the others of a brand guide each from
// theirs. `pnpm brand` writes them to its file.
// Each step has the lightness of `scale.json`, so text can be read as well as in the other brands. The color itself stays
// exactly as it is where that is possible: on the main button in light mode, or a bright one in dark mode.
import { readFileSync } from "node:fs";
import { apart, difference, follows, problemsIn } from "../utils/color-checks.mjs";
import { labOf, linear, ratio } from "../utils/ratio.mjs";

const read = (file) => JSON.parse(readFileSync(new URL(`../../packages/tokens/src/${file}`, import.meta.url), "utf8"));
const colorsIn = (palette) => Object.fromEntries(Object.entries(palette).flatMap(([name, { $value }]) => ($value?.hex ? [[name, $value.hex]] : [])));

const between = (x, [a, b], [c, d]) => c + ((x - a) / (b - a)) * (d - c);
const clamp = (x, low, high) => Math.min(high, Math.max(low, x));

const lchOf = (hex) => {
  const [l, a, b] = labOf(linear(hex));
  return { l, c: Math.hypot(a, b), h: Math.atan2(b, a) };
};
/** Red, green and blue from 0 to 1, or outside of that when a screen can't show the color. */
const rgbOf = ({ l, c, h }) => {
  const [a, b] = [c * Math.cos(h), c * Math.sin(h)];
  const [x, y, z] = [l + 0.3963377774 * a + 0.2158037573 * b, l - 0.1055613458 * a - 0.0638541728 * b, l - 0.0894841775 * a - 1.291485548 * b].map(
    (v) => v ** 3,
  );
  return [
    4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
    -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
    -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z,
  ].map((v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
};
/** The color as a hex, less strong when a screen can't show it. */
const hexOf = (color) => {
  let { c } = color,
    rgb = rgbOf(color);
  while (c > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) rgb = rgbOf({ ...color, c: (c = Math.max(0, c - 0.002)) });
  return `#${rgb
    .map((v) =>
      Math.round(clamp(v, 0, 1) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
};

const scale = read("scale.json");
const steps = Object.entries(scale.accent).map(([step, [l, c]]) => ({ step: Number(step), l, c }));
const primitive = read("primitive.tokens.json").palette,
  ours = colorsIn(primitive);
const themes = ["light", "dark"].map((mode) => read(`theme/${mode}.tokens.json`));
/** "bg.primary" as a color in light and in dark, from the raw colors. */
const colorsOf = (palette) => (path) =>
  themes.map((theme) => {
    const [group, name] = path.split(".");
    return palette[/^\{palette\.(\w+)\}$/.exec(theme[group][name].$value)[1]];
  });

/** What a button follows instead, so the main one and the one that deletes don't look alike in any color. */
export const looks = {
  "black-main": { bgPrimary: "bg.inverse", bgPrimaryHovered: "bg.inverseHovered", bgPrimaryPressed: "bg.inversePressed", fgPrimary: "fg.onInverse" },
  "quiet-delete": {
    // Quiet like `secondary`, and then as Delete in a menu.
    bgDanger: "bg.control",
    bgDangerHovered: "bg.dangerSubtle",
    bgDangerPressed: "bg.dangerSubtlePressed",
    fgDanger: "fg.danger",
    fgDangerPressed: "fg.dangerPressed",
    borderDanger: "border.strong",
    borderDangerHovered: "border.dangerSubtle",
    borderDangerPressed: "border.dangerSubtle",
  },
};

/** The strongest color a screen can show at this lightness. */
const strongest = (l, h) => {
  let c = 0;
  while (c < 0.4 && rgbOf({ l, c: c + 0.004, h }).every((v) => v >= -0.0005 && v <= 1.0005)) c += 0.004;
  return Math.max(c, 0.004);
};

const at = (step) => scale.accent[step][0];
/** Moves every lightness along with two steps that have to be at another one: that of light mode, `low`, and that of dark mode, `middle`. */
const moved =
  ([top, middle, low, bottom], button, darkButton) =>
  (l) =>
    l >= middle
      ? between(l, [middle, top], [darkButton, top])
      : l >= low
        ? between(l, [low, middle], [button, darkButton])
        : between(l, [bottom, low], [bottom, button]);
/** Every step, with the main button of light mode at one lightness and that of dark mode at another. */
function made(color, { button, darkButton, turned = 0, exact }) {
  // As strong as the color is for its lightness, so navy stays quiet and orange stays bright. Tints are never louder than in other brands by much.
  const h = color.h + turned,
    strength = Math.min(1, color.c / strongest(color.l, color.h)),
    lightness = moved([0, 300, 600, 900].map(at), button, darkButton);
  return {
    ...greys({ h, much: Math.min(1, color.c / 0.1) }),
    ...Object.fromEntries(
      steps.map(({ step, l, c }) => [`accent${step}`, hexOf({ l: lightness(l), c: Math.min(strength * strongest(lightness(l), h), c * 1.1), h })]),
    ),
    ...exact,
  };
}
const greys = ({ h, much }) => Object.fromEntries(Object.entries(scale.gray).map(([step, [l, grey]]) => [`gray${step}`, hexOf({ l, c: grey * much, h })]));

const degrees = Math.PI / 180;
/** Where the red of what deletes is, and how close is too close. */
const tooRed = 22 * degrees;
/** People who can't see red confuse it with any green that is dark enough for white text, until the green is this blue. */
const safeGreen = 174 * degrees,
  mostTurn = 32 * degrees;

/**
 * The colors of a brand, and what happened to the one it is made from: `use` is "light" or "dark" when the main button has
 * exactly that color in that mode, and `changed` says why it hasn't in light mode. Gives `problem` instead when its main button would
 * look like the one that deletes. `button` is what buttons follow in this brand, such as one of `looks`, which solves that.
 * `own` has the colors that are already chosen, such as its own red.
 */
export function brandColors(hex, button = {}, own = {}) {
  const shared = { ...ours, ...own };
  const color = lchOf(hex),
    isGrey = color.c < 0.03,
    red = lchOf(shared.red600).h;
  const turn = Math.abs(((color.h - red + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
  const isRed = !isGrey && turn < tooRed,
    components = { ...follows, button: { ...follows.button, ...button } };
  const { bgPrimary, bgDanger } = components.button;
  if (isRed && bgPrimary === "bg.primary" && bgDanger === "bg.danger") return { problem: "A main button in this color looks like the red one that deletes" };
  // As dark as the color itself, but with room for a darker step under the pointer.
  const wanted = { button: color.l <= 0.6 ? clamp(color.l, 0.34, 0.57) : at(600), darkButton: color.l >= 0.68 ? Math.min(color.l, 0.9) : at(300), turned: 0 };
  const near = (l, low, high) => [l, ...Array.from({ length: Math.round((high - low) / 0.01) + 1 }, (_, i) => low + i * 0.01)];
  const toBlue = safeGreen - color.h,
    turns = !isGrey && toBlue > 0 && toBlue < mostTurn ? [0, 0.25, 0.5, 0.75, 1].map((part) => part * toBlue) : [0];
  // The nearest first. In light mode more than a little darker is another color.
  const tries = near(wanted.button, 0.34, 0.57)
    .flatMap((button) => near(wanted.darkButton, 0.74, 0.9).flatMap((darkButton) => turns.map((turned) => ({ button, darkButton, turned }))))
    .filter((t) => Math.abs(t.button - wanted.button) < 0.14)
    .map((t) => ({ ...t, far: 2 * Math.abs(t.button - wanted.button) + Math.abs(t.darkButton - wanted.darkButton) + t.turned }))
    .sort((x, y) => x.far - y.far);
  const palettes = (t) => {
    // Exactly the color, not nearly, where a step ends up on it.
    const use = t.turned ? undefined : t.button === color.l ? "light" : t.darkButton === color.l ? "dark" : undefined;
    return {
      use,
      palette: { ...shared, ...made(color, { ...t, exact: use && { [use === "light" ? "accent600" : "accent300"]: hex.toLowerCase() } }), ...own },
    };
  };
  // Most fail on the main button alone, which many of them share, so that comes first.
  const isClear = (palette) => {
    const of = colorsOf(palette),
      danger = of(bgDanger);
    return of(bgPrimary).map((main, i) => Object.values(difference(main, danger[i])).every((far) => far >= apart));
  };
  const failed = new Set(),
    keysOf = (t) => [`light ${t.button} ${t.turned}`, `dark ${t.darkButton} ${t.turned}`];
  const problems = ({ palette }) => problemsIn(colorsOf(palette), components);
  for (const t of tries) {
    const keys = keysOf(t);
    if (keys.some((key) => failed.has(key))) continue;
    const { use, palette } = palettes(t),
      clear = isClear(palette),
      light = steps.map(({ step }) => lchOf(palette[`accent${step}`]).l);
    clear.forEach((is, i) => is || failed.add(keys[i]));
    if (light.some((l, i) => i && l > light[i - 1] - 0.008) || clear.includes(false) || problems({ palette }).length) continue;
    return {
      palette: Object.fromEntries(Object.entries(palette).filter(([name]) => name in own || /^(gray|accent)\d/.test(name))),
      use,
      isRed,
      ...(use !== "light" && {
        changed:
          color.l > 0.6
            ? "white text can't be read on it"
            : color.l < 0.34
              ? "it is so dark that nobody would see it change under the pointer"
              : problems(palettes(wanted)).some((p) => p.includes("look alike"))
                ? "people who are color blind would take it for the red of a delete button"
                : "text in it can't be read on every background",
      }),
    };
  }
  return { problem: "As dark as white text needs, a main button in this color looks like the red one that deletes to people who can't see red or green" };
}

// --- The other colors of a brand guide -------------------------------------

/** What a color means, and the hue that has it. The step is the one people see most in light mode. */
const tones = { danger: ["red", 600], warning: ["yellow", 700], success: ["green", 700], info: ["blue", 700] };
/** Which steps can be text on which, in every hue. "Your own tokens" in Storybook promises these. */
const readable = [
  [700, 50],
  [700, 100],
  [800, 50],
  [800, 100],
  [800, 200],
  [300, 900],
  [200, 900],
  [200, 800],
];
const isReadable = (palette, hue) => readable.every(([text, fill]) => ratio(palette[hue + text], palette[hue + fill]) >= 4.5);
const isInOrder = (colors) =>
  colors.every((hex, i) => !i || (ratio(hex, "#ffffff") > ratio(colors[i - 1], "#ffffff") && lchOf(hex).l < lchOf(colors[i - 1]).l - 0.004));
/** The others are measured against these. Their lightness is the same in any brand, so any brand will do. */
const anyBrand = { ...ours, ...made(lchOf("#3f63b0"), { button: 0.5, darkButton: at(300) }) };

/**
 * The steps of one hue from one color, and `exact`, the step that has just that color. `base` is how light and strong each step
 * is, `key` the one people see most in light mode, and `isRight` what else must be true.
 */
function hueFrom(hex, hue, { base, key = 600, isRight = () => true }) {
  const color = lchOf(hex),
    strength = Math.min(1, color.c / strongest(color.l, color.h)),
    lightOf = (step) => base.find((s) => s.step === step).l;
  const ends = [0, 300, key, 900].map(lightOf);
  const range = (low, high) => Array.from({ length: Math.round((high - low) / 0.01) + 1 }, (_, i) => low + i * 0.01);
  const light = { is: color.l <= 0.62 && color.l >= 0.3 ? color.l : lightOf(key) },
    dark = { is: color.l > 0.62 && color.l <= 0.92 ? color.l : lightOf(300) };
  const tries = [light.is, ...range(0.32, 0.58)]
    .flatMap((button) =>
      [dark.is, ...range(0.72, 0.9)].map((darkButton) => ({ button, darkButton, far: 2 * Math.abs(button - light.is) + Math.abs(darkButton - dark.is) })),
    )
    .sort((x, y) => x.far - y.far);
  for (const { button, darkButton } of tries) {
    const lightness = moved(ends, button, darkButton),
      all = base.map(({ step, l, c }) => ({
        step,
        l: lightness(l),
        hex: hexOf({ l: lightness(l), c: Math.min(strength * strongest(lightness(l), color.h), c * 1.1), h: color.h }),
      }));
    const nearest = all.reduce((a, b) => (Math.abs(b.l - color.l) < Math.abs(a.l - color.l) ? b : a));
    // With just that color in the step closest to it, or without.
    for (const exact of [nearest.step, undefined]) {
      const palette = Object.fromEntries(all.map(({ step, hex: made }) => [hue + step, step === exact ? hex : made]));
      if (isInOrder(Object.values(palette)) && isReadable(palette, hue) && isRight(palette)) return { palette, exact };
    }
  }
  return undefined;
}
const accentSteps = steps.filter(({ step }) => step !== 850);
const isFine = (words, palette) => !problemsIn(colorsOf({ ...anyBrand, ...palette })).some((problem) => words.test(problem));

/** The greys, with the tint of one grey. */
export function greyColors(hex) {
  // In a light or very dark one the same tint looks louder, so it gets less there.
  const { l, c, h } = lchOf(hex),
    much = Math.min(c, 0.045) / scale.gray[500][1],
    most = (l) => (l < 0.5 ? 0.028 : (1 - l) * 0.12);
  const palette = Object.fromEntries(
    Object.entries(scale.gray).map(([step, [l, grey]]) => [`gray${step}`, hexOf({ l, c: Math.min(grey * much, Math.max(grey, most(l))), h })]),
  );
  const nearest = Object.keys(palette).reduce((a, b) => (Math.abs(lchOf(palette[b]).l - l) < Math.abs(lchOf(palette[a]).l - l) ? b : a)),
    exact = { ...palette, [nearest]: hex };
  return isInOrder(Object.values(exact)) && isFine(/./, exact) ? { palette: exact, exact: Number(nearest.slice(4)) } : { palette };
}
/** The color of errors, warnings, success or information. Its text can be read on its tint, and what deletes on its button. */
export function toneColors(tone, hex) {
  const [hue, key] = tones[tone],
    base = Object.keys(ours)
      .filter((name) => name.startsWith(hue))
      .map((name) => {
        const { l, c } = lchOf(ours[name]);
        return { step: Number(name.slice(hue.length)), l, c };
      });
  return { hue, key, ...hueFrom(hex, hue, { base, key, isRight: (palette) => isFine(new RegExp(tone, "i"), palette) }) };
}
/** Any other color of a company, for pictures, charts and marketing. */
export const extraColors = (name, hex) => hueFrom(hex, name, { base: accentSteps });

/** One color as the token files write it. */
const token = (hex) => ({
  $value: { colorSpace: "srgb", components: [1, 3, 5].map((i) => Number((parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4))), hex },
});
/** Its lines in a token file. */
export const colorLines = (palette) =>
  Object.entries(palette)
    .map(([name, hex]) => {
      const { colorSpace, components } = token(hex).$value;
      return `    "${name}": { "$value": { "colorSpace": "${colorSpace}", "components": [${components.join(", ")}], "hex": "${hex}" } }`;
    })
    .join(",\n");
/** A brand's file. */
export const brandFile = (palette, description) => `{
  "$description": ${JSON.stringify(description)},
  "palette": {
    "$type": "color",
${colorLines(palette)}
  }
}
`;
