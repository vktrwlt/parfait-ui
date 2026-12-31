import type { Brand, Density } from "@parfait-ui/react";
import { brands, brandValues, cssName, defaultBrand } from "@parfait-ui/tokens";
import { createContext, useContext } from "react";
import type { Token } from "../../../packages/mcp/src/types";

/** What the toolbar is set to. `isDark` is also true for a dark device with the theme on System. */
export const Toolbar = createContext<{ isDark: boolean; brand: Brand; density: Density }>({ isDark: false, brand: defaultBrand, density: "normal" });

/** The brand in the address of the page, or the default when there is none by that name. */
export const knownBrand = (name: string) => (name in brands ? name : defaultBrand) as Brand;

/** Each brand's colors, and the fonts and corners in which brands differ, by "--parfait-bg-page". */
const colors = Object.fromEntries(
  Object.entries(brands).map(([brand, groups]) => [
    brand,
    new Map([
      ...Object.entries(brandValues[brand as Brand]),
      ...Object.entries(groups).flatMap(([group, names]) => Object.entries(names).map(([name, value]) => [cssName(group, name), value as string] as const)),
    ]),
  ]),
);
const color = String.raw`(#\w+|rgb\([^)]*\))`;
const pair = new RegExp(String.raw`light-dark\(${color}, ${color}\)`, "g");

/** The two sides of a color in the brand of the toolbar, by "--parfait-bg-page". */
export function useSides() {
  const { brand } = useContext(Toolbar);
  return (name: string) => {
    const [, light, dark] = new RegExp(pair.source).exec(colors[brand]!.get(name) ?? "") ?? [];
    return light && dark ? { light, dark } : undefined;
  };
}

/** Gives the one value a token has now, for the brand, theme and density in the toolbar. */
export function useValue() {
  const { isDark, brand, density } = useContext(Toolbar);
  return (t: Token): string => {
    if (t.compact && density !== "normal") return t[density]!;
    return (colors[brand]!.get(t.name) ?? t.value!).replace(pair, isDark ? "$2" : "$1");
  };
}
