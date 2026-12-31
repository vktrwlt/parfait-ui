// pnpm brand <name> <color>: makes a brand from one color, or gives one that is there new colors. `--default` makes it the
// brand of apps that don't name one. `--buttons black-main` or `--buttons quiet-delete` changes one of the two solid buttons,
// which a red or orange brand needs.
// pnpm brand <name> <file>, or only <file> when it names the brands: the same from a whole brand guide. See brand-guide.mjs.
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { brandColors, brandFile, looks } from "./brand-colors.mjs";

const here = fileURLToPath(new URL("../../packages/tokens/src/", import.meta.url));

/** "0A7CFF" or "#0a7cff" to "#0a7cff". A shell takes what follows a # for a comment, so it can be left out. */
export const hexFrom = (text = "") => {
  const [, hex] = /^#?([\da-f]{6}|[\da-f]{3})$/i.exec(text.trim()) ?? [];
  return hex && `#${(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex).toLowerCase()}`;
};
export const isBrandName = (name) => /^[a-z][a-z\d]*(-[a-z\d]+)*$/.test(name);

/** The two ways out when the main button would look like the one that deletes. */
export const choices = {
  "black-main": "The main button is black, and white in dark mode. Your color is for links and what is picked",
  "quiet-delete": "The main button has your color. Buttons that delete are white with red text, and dark in dark mode",
};
export const isLook = (name) => name in looks;

/** What to tell people about the color they gave. */
export function sayWhat(hex, { problem, palette, use, changed, isRed }, button = {}) {
  if (problem)
    return `${problem}. One of the two has to look different:\n${Object.entries(choices)
      .map(([name, what]) => `  ${name.padEnd(12)}  ${what}`)
      .join("\n")}`;
  const [light, dark] = [palette.accent600, palette.accent300],
    isBlack = button.bgPrimary === looks["black-main"].bgPrimary;
  return [
    isBlack && "The main button is black in light mode, and white in dark mode.",
    `${isBlack ? "Links and what is picked are" : "The main button is"} ${use === "light" ? `exactly ${hex} in light mode, and ${dark} in dark mode` : `${light} in light mode, close to ${hex}, because ${changed}. In dark mode ${isBlack ? "they are" : "it is"} ${use === "dark" ? `exactly ${hex}` : dark}`}.`,
    button.bgDanger === looks["quiet-delete"].bgDanger && "Buttons that delete are white with red text.",
    isRed && "Errors are red as well, so look at a form with an error and a link in it before you decide.",
  ]
    .filter(Boolean)
    .join(" ");
}

/** What buttons follow in a brand that is there, by its file. */
export function buttonsOf(name, folder = here) {
  const path = join(folder, `brand/${name}.tokens.json`),
    { button = {} } = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : {};
  return Object.fromEntries(Object.entries(button).flatMap(([key, { $value }]) => (/^\{.+\}$/.test($value) ? [[key, $value.slice(1, -1)]] : [])));
}
const looksIn = (look) => [look ?? []].flat();
/** With one look for its buttons, or a list of them, in place of what it had. The rest of it, such as its corners, stays. */
export const withLook = (button, look) =>
  Object.assign(
    Object.fromEntries(Object.entries(button).filter(([key]) => !looksIn(look).length || !Object.values(looks).some((names) => key in names))),
    ...looksIn(look).map((name) => looks[name]),
  );
/** The colors that a brand has besides its greys and main one. */
export function ownColors(name, folder = here) {
  const path = join(folder, `brand/${name}.tokens.json`),
    { palette = {} } = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : {};
  return Object.fromEntries(Object.entries(palette).flatMap(([key, { $value }]) => ($value?.hex && !/^(gray|accent)\d/.test(key) ? [[key, $value.hex]] : [])));
}

/**
 * Writes the file of a brand, and lists it in the resolver. `isOnly` takes the place of all brands there are, and
 * `settings` has its fonts and corners. `description` is only for a brand without one, and `says` takes the place of what it has.
 */
export function writeBrand({ name, palette, description, says, look, settings, isDefault = false, isOnly = false, folder = here }) {
  const list = join(folder, "tokens.resolver.json"),
    file = `brand/${name}.tokens.json`,
    path = join(folder, file);
  const resolver = JSON.parse(readFileSync(list, "utf8")),
    { brand } = resolver.modifiers;
  const old = Object.values(brand.contexts)
    .flat()
    .map(({ $ref }) => $ref);
  // Only its colors are new. Its fonts, corners and components stay.
  const { palette: colors, $description = description, ...rest } = existsSync(path) && !isOnly ? JSON.parse(readFileSync(path, "utf8")) : {};
  for (const [group, values] of Object.entries(settings ?? {})) rest[group] = { ...rest[group], ...values };
  if (looksIn(look).length) {
    const names = Object.keys(Object.assign({}, ...Object.values(looks)));
    rest.button = Object.fromEntries([
      ...Object.entries(rest.button ?? {}).filter(([key]) => !names.includes(key)),
      ...Object.entries(withLook({}, look)).map(([key, to]) => [key, { $type: "color", $value: `{${to}}` }]),
    ]);
  }
  if (isOnly) for (const other of old) rmSync(join(folder, other));
  const text = brandFile(palette, says ?? $description),
    more = JSON.stringify(rest, null, 2).split("\n").slice(1).join("\n");
  writeFileSync(path, Object.keys(rest).length ? `${text.replace(/\n\}\n$/, "")},\n${more}\n` : text);
  brand.contexts = { ...(!isOnly && brand.contexts), [name]: [{ $ref: file }] };
  if (isDefault || isOnly) brand.default = name;
  writeFileSync(list, `${JSON.stringify(resolver, null, 2)}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const stop = (text) => {
    console.error(text);
    process.exit(1);
  };
  const { values, positionals } = parseArgs({ allowPositionals: true, options: { default: { type: "boolean" }, buttons: { type: "string" } } });
  const [name = "", given] = positionals.length === 1 && !isBrandName(positionals[0]) ? [undefined, positionals[0]] : positionals,
    hex = hexFrom(given);
  const next = 'Then run "pnpm build", and pick it at the top of Storybook.',
    look = values.buttons?.split(",");
  if (given?.endsWith(".json")) {
    if (look) stop('Write "buttons" in the file instead');
    const { guideFrom, saveGuide } = await import("./brand-guide.mjs"),
      guide = guideFrom(given, name || undefined);
    if (guide.problems.length) stop(guide.problems.join("\n"));
    saveGuide(guide, { isDefault: values.default });
    console.log(`${guide.said.join("\n\n")}\n\nIt is in packages/tokens/src/brand. ${next}`);
  } else {
    if (!isBrandName(name) || !hex) stop("Give a name in small letters and a color, or the file of a brand guide: pnpm brand sunrise 0a7cff");
    if (look && !look.every(isLook)) stop(`--buttons is ${Object.keys(choices).join(" or ")}`);
    const button = withLook(buttonsOf(name), look),
      made = brandColors(hex, button, ownColors(name));
    if (made.problem) stop(`${sayWhat(hex, made)}\n\nAdd the one you want, such as: pnpm brand ${name} ${hex.slice(1)} --buttons black-main`);
    writeBrand({ name, ...made, look, description: `Made from ${hex}`, isDefault: values.default });
    console.log(
      `${sayWhat(hex, made, button)}\n\nIt is in packages/tokens/src/brand/${name}.tokens.json. Say there, in "$description", what it looks like. ${next}`,
    );
  }
}
