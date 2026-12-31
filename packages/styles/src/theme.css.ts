import { globalStyle } from "@vanilla-extract/css";
import { brandStyles, brandVars, component, cssName, defaultBrand, densityVars, sharedColors, themeStyles, vars } from "@parfait-ui/tokens";
import { base, theme } from "./layers.css.js";

/**
 * A brand is the same in every product, so an app can't give a variable of the theme another value. In a layer,
 * `!important` wins over all CSS outside of it. A change around one part of a page still works: the lint rule finds those.
 */
const locked = (all: Record<string, string>) => Object.fromEntries(Object.entries(all).map(([name, value]) => [name, `${value} !important`]));
const tokens = (selector: string, all: Record<string, string>) => globalStyle(selector, { "@layer": { [theme]: { vars: locked(all) } } });
/** Empty, so each follows its semantic token. Those in which brands differ are in `brandStyles`. */
const componentTokens = Object.fromEntries(
  Object.entries(component).flatMap(([group, names]) => Object.keys(names).map((name) => [cssName(group, name), "initial"])),
);

globalStyle(":root", { "@layer": { [theme]: { colorScheme: "light dark" } } });
// Repeated on [data-theme] on purpose. Bundlers such as Vite rewrite light-dark() for older
// browsers into variables that resolve where they are declared, so declaring the tokens only on
// :root would lock nested sections to the page's mode. Tokens that an app adds need the same selector.
tokens(":root, [data-theme], [data-brand]", { ...themeStyles, ...componentTokens });
tokens(":root", { ...sharedColors, ...brandVars[defaultBrand] });
// Also where only the density changes, for a brand can point at something that follows it, such as the padding of a card.
if (Object.keys(brandStyles).length) tokens(":root, [data-theme], [data-brand], [data-density]", brandStyles);
for (const [brand, vars] of Object.entries(brandVars)) tokens(`[data-brand="${brand}"]`, vars);
// Not on [data-theme], so a dark section inside a comfortable page stays comfortable.
tokens(":root, [data-density]", densityVars.normal);
/** The page, when the `Provider` around the app says so. A rule of its own each time: a browser drops the whole rule when it doesn't know one selector in it. */
const page = (name: string, value: string) => `:root:has([data-page-${name}="${value}"])`;
tokens('[data-density="compact"]', densityVars.compact);
tokens('[data-density="comfortable"]', densityVars.comfortable);

globalStyle('[data-theme="system"]', { "@layer": { [theme]: { colorScheme: "light dark" } } });
globalStyle('[data-theme="light"]', { "@layer": { [theme]: { colorScheme: "light" } } });
globalStyle('[data-theme="dark"]', { "@layer": { [theme]: { colorScheme: "dark" } } });

for (const [brand, vars] of Object.entries(brandVars)) tokens(page("brand", brand), vars);
for (const [density, vars] of Object.entries(densityVars)) tokens(page("density", density), vars);
for (const [mode, colorScheme] of [
  ["system", "light dark"],
  ["light", "light"],
  ["dark", "dark"],
] as const)
  globalStyle(page("theme", mode), { "@layer": { [theme]: { colorScheme } } });

// Themed sections repeat the text color: `color` is inherited already resolved,
// so without this a dark section would keep its light parent's text color.
globalStyle(":root, [data-theme], [data-brand]", {
  "@layer": { [base]: { backgroundColor: vars.bg.page, color: vars.fg.default } },
});
// The browser's own 8px would put a gap around every page.
globalStyle("body", { "@layer": { [base]: { margin: 0 } } });
// A link or a file name can be longer than its box. Tables and flex rows still size to whole words.
globalStyle(":root", { "@layer": { [base]: { fontFamily: vars.font.body, overflowWrap: "break-word" } } });
