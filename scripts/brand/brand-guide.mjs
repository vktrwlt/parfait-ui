// Reads a brand guide: one JSON file that says which color has which job, and makes the brands from it. `pnpm brand` and
// `pnpm bootstrap` take one in place of a color. "Foundations/Themes and density" in Storybook shows what goes in it.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { brandColors, colorLines, extraColors, greyColors, looks, toneColors } from "./brand-colors.mjs";
import { buttonsOf, choices, hexFrom, isBrandName, sayWhat, withLook, writeBrand } from "./brand.mjs";

const here = fileURLToPath(new URL("../../packages/tokens/src/", import.meta.url));
const read = (file, folder = here) => JSON.parse(readFileSync(join(folder, file), "utf8"));

const tones = ["danger", "warning", "success", "info"],
  colors = ["main", "gray", ...tones],
  corners = ["mark", "item", "control", "surface"],
  fonts = ["body", "heading", "mono"];
const keys = [...colors, "buttons", "fonts", "headingWeight", "corners", "description"];
/** Hues that are here already, so an extra color can't take their name. */
const taken = ["white", "gray", "accent", "red", "orange", "yellow", "green", "teal", "blue", "purple", "pink"];
const isObject = (value) => !!value && typeof value === "object" && !Array.isArray(value);
const list = (words) => words.join(", ").replace(/, ([^,]+)$/, " or $1");

/** Everything wrong with one brand in the file, each as a sentence that says what to write. */
function mistakesIn(brand) {
  if (!isObject(brand)) return ['write its colors in braces, such as { "main": "#0a7cff" }'];
  const { buttons, fonts: type, headingWeight, corners: round, description } = brand,
    looksHere = [buttons ?? []].flat();
  return [
    ...Object.keys(brand)
      .filter((key) => !key.startsWith("$") && !keys.includes(key))
      .map((key) => `"${key}" is nothing a brand has. It has ${list(keys)}. Other colors go in "extra", beside the brand`),
    brand.main === undefined && '"main" is missing. It is the color of links and what is picked, and of the main button',
    ...colors
      .filter((key) => brand[key] !== undefined && !(typeof brand[key] === "string" && hexFrom(brand[key])))
      .map((key) => `"${key}" is ${JSON.stringify(brand[key])}. Write a color as six numbers and letters, such as "#0a7cff"`),
    ...looksHere
      .filter((look) => !Object.hasOwn(looks, look))
      .map((look) => `"buttons" is ${JSON.stringify(look)}. Write ${list(Object.keys(looks))}, or a list of two`),
    ...(type === undefined
      ? []
      : !isObject(type)
        ? ['"fonts" is an object, such as { "heading": "Georgia" }']
        : Object.entries(type).flatMap(([key, font]) => [
            !fonts.includes(key) && `"fonts" has "${key}". It takes ${list(fonts)}`,
            !([font].flat().length && [font].flat().every((name) => typeof name === "string" && /^[\p{L}\d][\p{L}\d ,.-]*$/u.test(name))) &&
              `the "${key}" font is ${JSON.stringify(font)}. Write its name, or a list of names`,
          ])),
    headingWeight !== undefined &&
      !(Number.isInteger(headingWeight) && headingWeight >= 100 && headingWeight <= 900) &&
      '"headingWeight" is a number from 100 to 900',
    ...(round === undefined
      ? []
      : !isObject(round)
        ? ['"corners" is an object, such as { "control": 8 }']
        : [
            ...Object.entries(round).flatMap(([key, px]) => [
              !corners.includes(key) && `"corners" has "${key}". It takes ${list(corners)}`,
              !(Number.isInteger(px) && px >= 0 && px <= 64) && `the corner "${key}" is ${JSON.stringify(px)}. Write whole pixels, such as 8`,
            ]),
            corners
              .map((key) => round[key])
              .filter(Number.isInteger)
              .some((px, i, all) => i && px < all[i - 1]) &&
              `"corners" go from small to large: ${corners.join(", ")}. A shape inside another never has the larger one`,
          ]),
    description !== undefined && typeof description !== "string" && '"description" is a sentence',
  ].filter(Boolean);
}

/** Fonts and corners as a brand's file has them. The corners it doesn't name stay, unless they would be larger outside than inside. */
function settingsOf({ fonts: type, headingWeight, corners: round }) {
  const { font, fontWeight, radius } = read("semantic.tokens.json"),
    settings = {};
  if (type)
    settings.font = {
      $type: font.$type,
      ...Object.fromEntries(
        Object.entries(type).map(([key, names]) => {
          const own = [names]
              .flat()
              .flatMap((name) => name.split(","))
              .map((name) => name.trim()),
            rest = (key === "mono" ? font.mono : font.body).$value;
          // Something has to show until the font is there, and in letters that it doesn't have.
          return [key, { $value: /^(serif|sans-serif|monospace|system-ui|cursive)$/.test(own.at(-1)) ? own : [...own, ...rest] }];
        }),
      ),
    };
  if (headingWeight) settings.fontWeight = { $type: fontWeight.$type, heading: { $value: headingWeight } };
  if (round) {
    const raw = read("primitive.tokens.json").radius,
      usual = ({ $value }) => (typeof $value === "string" ? usual(raw[$value.slice(8, -1)]) : $value.value);
    const px = corners.map(
      (key, i) =>
        round[key] ??
        Math.min(Math.max(usual(radius[key]), ...corners.slice(0, i).map((k) => round[k] ?? 0)), ...corners.slice(i).map((k) => round[k] ?? Infinity)),
    );
    settings.radius = { $type: "dimension", ...Object.fromEntries(corners.map((key, i) => [key, { $value: { value: px[i], unit: "px" } }])) };
  }
  return settings;
}

/** One brand, made: what to write in its file, and what became of each color. */
function brandFrom(name, guide, folder) {
  const hexes = Object.fromEntries(colors.flatMap((key) => (guide[key] ? [[key, hexFrom(guide[key])]] : []))),
    look = [guide.buttons ?? []].flat(),
    button = withLook(buttonsOf(name, folder), look);
  const problems = [],
    own = {},
    said = [];
  const isBright = (hex) =>
    Number.parseInt(hex.slice(1, 3), 16) * 0.299 + Number.parseInt(hex.slice(3, 5), 16) * 0.587 + Number.parseInt(hex.slice(5), 16) * 0.114 > 140;
  const why = (hex) => (isBright(hex) ? "it is too bright to read on white" : "text in it can't be read on every background");
  for (const tone of tones)
    if (hexes[tone]) {
      const { hue, key, palette } = toneColors(tone, hexes[tone]);
      if (!palette) {
        problems.push(`"${tone}" is ${hexes[tone]}, and no color close to it can be read everywhere. Take another`);
        continue;
      }
      Object.assign(own, palette);
      const [light, dark] = [palette[hue + key], palette[`${hue}300`]];
      said.push([
        tone,
        hexes[tone],
        light === hexes[tone]
          ? `exactly that in light mode, and ${dark} in dark mode`
          : `${light} in light mode, because ${why(hexes[tone])}. In dark mode ${dark === hexes[tone] ? "exactly that" : dark}`,
      ]);
    }
  if (hexes.gray) {
    const { palette, exact } = greyColors(hexes.gray);
    Object.assign(own, palette);
    said.push(["gray", hexes.gray, exact === undefined ? "all greys have its tint" : `exactly that in gray${exact}, and all greys have its tint`]);
  }
  if (problems.length) return { problems };
  const made = brandColors(hexes.main, button, own);
  if (made.problem)
    return {
      problems: [
        `${made.problem}. Say in "buttons" which of the two looks different:\n${Object.entries(choices)
          .map(([key, what]) => `    "${key}": ${what}`)
          .join("\n")}`,
      ],
    };
  const { accent600: light, accent300: dark } = made.palette,
    wide = Math.max(...said.map(([key]) => key.length), 4);
  said.sort(([a], [b]) => colors.indexOf(a) - colors.indexOf(b));
  const lines = [
    [
      "main",
      hexes.main,
      made.use === "light"
        ? `exactly that in light mode, and ${dark} in dark mode`
        : `${light} in light mode, because ${made.changed}. In dark mode ${made.use === "dark" ? "exactly that" : dark}`,
    ],
    ...said,
  ];
  // What the buttons and errors look like is in the words for one color. The colors themselves are in the list.
  const more = sayWhat(hexes.main, made, button)
    .split(/(?<=\.) (?=[A-Z])/)
    .filter((line) => /^(The main button is black|Buttons|Errors)/.test(line));
  return {
    problems,
    name,
    palette: made.palette,
    look,
    settings: settingsOf(guide),
    description: guide.description,
    said: [`${name}\n${lines.map(([key, hex, what]) => `  ${key.padEnd(wide)}  ${hex}  ${what}`).join("\n")}`, ...more].join("\n  "),
  };
}

/**
 * The brands of a guide, made and measured, or `problems`, all of them at once. `name` is for a file with one brand. Nothing is
 * written yet, so a mistake changes nothing.
 */
export function guideFrom(file, name, folder = here) {
  const path = resolve(process.env.INIT_CWD ?? ".", file),
    no = (...problems) => ({ problems });
  if (!existsSync(path)) return no(`There is no file ${path}`);
  let guide;
  try {
    guide = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    return no(`${file} is not JSON: ${error.message}`);
  }
  if (!isObject(guide)) return no(`${file} has no brand in it. Write its colors in braces, such as { "main": "#0a7cff" }`);
  const { brands, default: first, extra = {}, ...rest } = guide,
    isMany = brands !== undefined,
    problems = [];
  if (isMany && !(isObject(brands) && Object.keys(brands).length)) return no('"brands" has each brand by its name, such as { "acme": { "main": "#0a7cff" } }');
  if (isMany) for (const key of Object.keys(rest).filter((key) => !key.startsWith("$"))) problems.push(`"${key}" is beside "brands". Write it in each brand`);
  if (!isMany && first !== undefined) problems.push('"default" is for a file with "brands"');
  if (!isMany && !name) problems.push(`Name the brand too, in small letters: pnpm brand acme ${file}`);
  const all = isMany ? brands : { [name ?? "brand"]: rest };
  if (isMany && first !== undefined && !Object.hasOwn(all, first)) problems.push(`"default" is ${JSON.stringify(first)}, which is none of the brands`);
  for (const key of Object.keys(all)) if (!isBrandName(key)) problems.push(`"${key}" can't be the name of a brand. Use small letters, such as "night-shift"`);
  for (const [key, brand] of Object.entries(all)) problems.push(...mistakesIn(brand).map((mistake) => (isMany ? `${key}: ${mistake}` : mistake)));
  if (!isObject(extra)) problems.push('"extra" has each color by its name, such as { "sunset": "#ff7a00" }');
  else
    for (const [key, hex] of Object.entries(extra)) {
      if (!/^[a-z]+$/.test(key)) problems.push(`"${key}" can't be the name of an extra color. Use one word in small letters, such as "sunset"`);
      else if (taken.includes(key)) problems.push(`There is a "${key}" here already. Give the extra color another name, such as "brand${key}"`);
      if (typeof hex !== "string" || !hexFrom(hex))
        problems.push(`"${key}" is ${JSON.stringify(hex)}. Write a color as six numbers and letters, such as "#0a7cff"`);
    }
  if (problems.length) return no(...problems);

  const made = Object.entries(all).map(([key, brand]) => brandFrom(key, brand, folder));
  made.forEach((brand, i) => problems.push(...brand.problems.map((problem) => (isMany ? `${Object.keys(all)[i]}: ${problem}` : problem))));
  const extras = Object.entries(extra).map(([key, hex]) => ({ key, hex: hexFrom(hex), ...extraColors(key, hexFrom(hex)) }));
  for (const { key, hex, palette } of extras) if (!palette) problems.push(`"${key}" is ${hex}, and no steps of it can be read. Take another`);
  if (problems.length) return no(...problems);
  const said = made.map((brand) => brand.said);
  if (extras.length)
    said.push(
      `Extra, the same in every brand, for pictures, charts and marketing\n${extras.map(({ key, hex, exact }) => `  ${hex}  ${exact === undefined ? `the steps ${key}0 to ${key}900 are close to it` : `exactly that is ${key}${exact}`}`).join("\n")}`,
    );
  return { problems, brands: made, default: isMany ? (first ?? Object.keys(all)[0]) : name, namesDefault: first !== undefined, extra: extras, said };
}

/** Writes a guide into the token files. `isOnly` takes the place of all brands there are. The default one changes with it, with `isDefault`, or when the file names one. */
export function saveGuide(
  { brands, default: first, namesDefault, extra },
  { isDefault = false, isOnly = false, describe = (name) => `The colors of ${name}`, folder = here } = {},
) {
  brands.forEach((brand, i) => writeBrand({ ...brand, says: brand.description, description: describe(brand.name), isOnly: isOnly && !i, folder }));
  if (isOnly || isDefault || namesDefault) {
    const path = join(folder, "tokens.resolver.json"),
      resolver = JSON.parse(readFileSync(path, "utf8"));
    resolver.modifiers.brand.default = first;
    writeFileSync(path, `${JSON.stringify(resolver, null, 2)}\n`);
  }
  if (!extra.length) return;
  const path = join(folder, "primitive.tokens.json"),
    isColor = /^ {4}"([a-z]+)\d+": \{/,
    names = extra.map(({ key }) => key);
  const lines = readFileSync(path, "utf8")
    .replaceAll("\r\n", "\n")
    .split("\n")
    .filter((line) => !names.includes(isColor.exec(line)?.[1]));
  const last = lines.findLastIndex((line) => isColor.test(line));
  lines[last] = `${lines[last].replace(/,$/, "")},\n${extra.map(({ palette }) => colorLines(palette)).join(",\n")}`;
  writeFileSync(path, lines.join("\n"));
}
