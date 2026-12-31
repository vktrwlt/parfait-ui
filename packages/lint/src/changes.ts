import { prefix } from "@parfait-ui/tokens";

/** What to do instead, for the lint rule and for CSS files. */
export const instead = (name: string) =>
  `${name} belongs to the theme, which is the same in every product. For a color or a size of your own, define a token with \`defineTokens\`. "Your own tokens" in the docs shows how.`;

/** Every variable of the theme that a piece of CSS gives another value, and where. Reading one with `var()` is fine. In plain CSS, `//` starts no comment. */
export function themeChanges(css: string, isPlain = false): { name: string; line: number }[] {
  // Comments and addresses become spaces, so the lines stay the same, and a `//` in an address or an inlined font hides nothing.
  const comments = isPlain ? "" : String.raw`|(?<![:\w])//.*`;
  const unread = new RegExp(String.raw`/\*[\s\S]*?\*/|url\(\s*(?:"[^"]*"|'[^']*'|[^)\n]*)\s*\)${comments}`, "g");
  const code = css.replace(unread, (part) => part.replace(/[^\n]/g, " "));
  return [...code.matchAll(new RegExp(`(?:^|[{};\\s"'\`])(--${prefix}-[\\w-]+)\\s*:|@property\\s+(--${prefix}-[\\w-]+)`, "g"))].map((found) => ({
    name: (found[1] ?? found[2])!,
    line: code.slice(0, found.index + found[0].indexOf("--")).split("\n").length,
  }));
}
