import { palette as colors, vars, type PaletteColor as ColorName, type Vars } from "@parfait-ui/tokens";

declare const group: unique symbol;
declare const isColor: unique symbol;
declare const isStep: unique symbol;

type ColorGroup = "bg" | "fg" | "border";
/** A token as CSS, for `style` and for the props that take one. It remembers its group, so a text color can't become a background. */
export type Token<G extends ColorGroup | Shared | "size" | "radius" | "zIndex"> = string & { readonly [group]: G };
/** A raw color. Not text, so it does nothing outside of `defineTokens`. */
export interface PaletteColor {
  readonly [isColor]: true;
}
/** A step of the spacing scale. */
export interface Step {
  readonly [isStep]: true;
}

/** Every hue, from 0 to 900. A higher number is darker. Only for `defineTokens`. */
export const palette = colors as unknown as Readonly<Record<ColorName, PaletteColor>>;

/** Text, depth, width and motion, for CSS of your own. `defineTokens` takes none of these: they are the same in every product. */
const shared = ["shadow", "width", "opacity", "font", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "duration", "easing"] as const;
/** Corners by purpose, without the steps they come from. */
const corners = ["mark", "item", "control", "surface", "round"] as const;
/** Not those of a dialog and a toast: our components set them. */
const stays = ["sticky", "header"] as const;

type Shared = (typeof shared)[number];
type Core = { readonly [G in ColorGroup]: { readonly [N in keyof Vars[G]]: Token<G> } } & {
  readonly [G in "gap" | "inset" | "size"]: { readonly [N in keyof Vars[G]]: Token<"size"> };
} & { readonly [G in Shared]: { readonly [N in keyof Vars[G]]: Token<G> } } & {
  readonly radius: { readonly [N in (typeof corners)[number]]: Token<"radius"> };
  readonly zIndex: { readonly [N in (typeof stays)[number]]: Token<"zIndex"> };
};
const pick = (from: object, names: readonly string[]) => Object.fromEntries(Object.entries(from).filter(([name]) => names.includes(name)));
const { bg, fg, border, gap, inset, size } = vars;
/** The tokens of the system, for CSS of your own, and for a token of yours that means the same as one of them. */
export const core = {
  ...{ bg, fg, border, gap, inset, size },
  ...pick(vars, shared),
  // The token is a part of the text's size, and CSS wants a length.
  letterSpacing: Object.fromEntries(Object.entries(vars.letterSpacing).map(([name, times]) => [name, `calc(${times} * 1em)`])),
  radius: pick(vars.radius, corners),
  zIndex: pick(vars.zIndex, stays),
} as unknown as Core;

/** Steps of 4px: 11 is 44px. They stay the same in every density. */
export const scale = { ...vars.space, ...vars.sizing } as unknown as Readonly<Record<keyof Vars["space"] | keyof Vars["sizing"], Step>>;

type Color<G extends ColorGroup> = { light: PaletteColor; dark: PaletteColor } | Token<G>;
export type TokenGroups = { [G in ColorGroup]?: Record<string, Color<G>> } & { size?: Record<string, Step | Token<"size">> };

declare const isDefined: unique symbol;
/** What `defineTokens` gives back. */
export type DefinedTokens<T> = { readonly [G in keyof T & (ColorGroup | "size")]: { readonly [N in keyof T[G]]: Token<G> } } & { readonly [isDefined]: true };

type Letter =
  | "a"
  | "b"
  | "c"
  | "d"
  | "e"
  | "f"
  | "g"
  | "h"
  | "i"
  | "j"
  | "k"
  | "l"
  | "m"
  | "n"
  | "o"
  | "p"
  | "q"
  | "r"
  | "s"
  | "t"
  | "u"
  | "v"
  | "w"
  | "x"
  | "y"
  | "z";
type Prefix<P extends string> = P extends "parfait" | `parfait-${string}` ? never : P extends `${Letter}${string}` ? P & Lowercase<P> : never;

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
const lower = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/,
  camel = /^[a-z][a-zA-Z0-9]*$/;
/** They end up in CSS, where a wrong name would do nothing and say nothing. */
const check = (name: string, isRight: boolean, how: string) => {
  if (!isRight) throw new Error(`"${name}" can't be the name of a token. ${how}`);
};

/** React takes a stylesheet by its name, and only once. So one that changed needs another name, such as after a save. */
const hash = (text: string) => ([...text].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) | 0, 0) >>> 0).toString(36);

/** The stylesheet of each set, for `TokenStyles`. Not on the set itself, where it would look like a token. */
const sheets = new WeakMap<object, { id: string; text: string }>();

/**
 * Tokens for what only your product means. Call it once in an app, and define every token with the `defineTokens` it gives,
 * so all of them start with the same `prefix`, and two apps on one page never mix up their colors.
 */
export function createTokens<const P extends string>({ prefix }: { prefix: Prefix<P> }) {
  const start: string = prefix;
  check(start, lower.test(start) && !/^parfait(-|$)/.test(start), 'Take the name of your product, in small letters, such as "orders". "parfait" is ours.');

  /** `name` is the pattern they are for, such as "planner". */
  function defineTokens<const T extends TokenGroups>(name: string, groups: T): DefinedTokens<T> {
    check(name, camel.test(name), 'Write it like a variable, such as "shiftPlanner".');
    const lines: string[] = [];
    const defined = Object.fromEntries(
      Object.entries(groups).map(([group, tokens]) => [
        group,
        Object.fromEntries(
          Object.entries(tokens).map(([token, value]) => {
            check(token, camel.test(token), 'Write it like a variable, such as "nightShift".');
            const is = typeof value === "object" && "light" in value ? `light-dark(${value.light}, ${value.dark})` : String(value);
            lines.push(`--${start}-${kebab(name)}-${group}-${kebab(token)}:${is}`);
            return [token, is];
          }),
        ),
      ]),
    );
    // On the same places as the theme's own, or a dark section and another brand would keep the colors of the page.
    const text = `:root,[data-theme],[data-brand],[data-density]{${lines.join(";")}}`;
    sheets.set(defined, { id: `${start}-${kebab(name)}-${hash(text)}`, text });
    return defined as DefinedTokens<T>;
  }

  return { defineTokens, TokenStyles };
}

/** The tokens as CSS variables, for a CSS file: `--orders-planner-bg-night-shift`. React puts them in the page once, however often this is there. */
function TokenStyles({ of }: { of: DefinedTokens<object> }) {
  const sheet = sheets.get(of);
  if (!sheet) throw new Error("TokenStyles needs what defineTokens gave back.");
  return (
    <style href={sheet.id} precedence="tokens">
      {sheet.text}
    </style>
  );
}
