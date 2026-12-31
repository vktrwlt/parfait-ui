import { brands, palettes } from "@parfait-ui/tokens";
import type { Rule } from "eslint";
import type { Node, ObjectExpression } from "estree-jsx";
import { library } from "./jsx.js";

const least = 4.5;
const modes = ["light", "dark"] as const;
type Colors = Record<(typeof modes)[number], string>;
/** The same token in every brand. */
type ByBrand = Record<string, Colors>;

/** Contrast, as WCAG measures it. */
const lightness = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i]!, 0);
const contrast = (a: string, b: string) => {
  const [high, low] = [lightness(a), lightness(b)].sort((x, y) => y - x) as [number, number];
  return (high + 0.05) / (low + 0.05);
};

const nameOf = (node: Node): string | undefined => (node.type === "Identifier" ? node.name : node.type === "Literal" ? String(node.value) : undefined);
/** `palette.blue50` to ["palette", "blue50"], and `core.bg.subtle` to three. */
function pathOf(node: Node): string[] | undefined {
  if (node.type === "Identifier") return [node.name];
  if (node.type !== "MemberExpression" || (node.computed && node.property.type !== "Literal")) return undefined;
  const before = pathOf(node.object as Node),
    name = nameOf(node.property as Node);
  return before && name !== undefined ? [...before, name] : undefined;
}
const entriesOf = (node: ObjectExpression) =>
  node.properties.map((p) =>
    p.type === "Property" && !p.computed
      ? { name: nameOf(p.key), value: p.value as Node, node: p as Node }
      : { name: undefined, value: undefined, node: p as Node },
  );

const byBrand = (color: (brand: string) => Colors | undefined): ByBrand | undefined => {
  const all = Object.keys(palettes).map((brand) => [brand, color(brand)] as const);
  return all.every(([, colors]) => colors) ? (Object.fromEntries(all) as ByBrand) : undefined;
};
const ofCore = (group: string, name: string) =>
  byBrand((brand) => {
    const found = /^light-dark\((#\w{6}), (#\w{6})\)$/.exec(
      (brands as unknown as Record<string, Record<string, Record<string, string>>>)[brand]?.[group]?.[name] ?? "",
    );
    return found ? { light: found[1]!, dark: found[2]! } : undefined;
  });

const capital = (name: string) => name[0]!.toUpperCase() + name.slice(1);
const states = /(Hovered|Pressed)$/;

export const readableTokens: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: { description: "Text in a color of your own can be read on its background, in every brand" },
    schema: [],
    messages: {
      low: 'fg.{{text}} on {{fill}} is {{is}} to 1 in {{mode}} mode with the brand {{brand}}. It needs {{least}}. Take a {{way}} text, or a fill further from it. "Your own tokens" in the docs has pairs that always work.',
      unknown: "Write the color here, as palette.blue50 or core.bg.subtle, so its contrast can be measured.",
    },
  },
  create(context) {
    /** What the file calls `palette` and `core`. */
    const names = new Map<string, string>();
    const report = (node: Node, messageId: string, data: Record<string, string> = {}) => context.report({ node: node as Rule.Node, messageId, data });

    const colorOf = (node: Node): ByBrand | undefined => {
      if (node.type === "ObjectExpression") {
        const sides = Object.fromEntries(entriesOf(node).map(({ name, value }) => [name, value && pathOf(value)]));
        const steps = modes.map((mode) => (names.get(sides[mode]?.[0] ?? "") === "palette" ? sides[mode]![1] : undefined));
        return byBrand((brand) => {
          const [light, dark] = steps.map((step) => (palettes as unknown as Record<string, Record<string, string>>)[brand]![step ?? ""]);
          return light && dark ? { light, dark } : undefined;
        });
      }
      const path = pathOf(node);
      return path?.length === 3 && names.get(path[0]!) === "core" ? ofCore(path[1]!, path[2]!) : undefined;
    };

    return {
      ImportDeclaration(node) {
        if (node.source.value !== `${library}/tokens`) return;
        for (const s of node.specifiers) if (s.type === "ImportSpecifier") names.set(s.local.name, nameOf(s.imported as Node)!);
      },
      CallExpression(node) {
        const groups = node.arguments[1];
        if (node.callee.type !== "Identifier" || node.callee.name !== "defineTokens" || groups?.type !== "ObjectExpression") return;
        const colors: Record<"bg" | "fg", Map<string, { is: ByBrand; node: Node }>> = { bg: new Map(), fg: new Map() };
        for (const { name: group, value, node: at } of entriesOf(groups as ObjectExpression)) {
          if (group === undefined) report(at, "unknown");
          if (group !== "bg" && group !== "fg") continue;
          if (value?.type !== "ObjectExpression") {
            report(at, "unknown");
            continue;
          }
          for (const { name, value: color, node: token } of entriesOf(value)) {
            const is = name !== undefined && color && colorOf(color);
            if (is) colors[group].set(name, { is, node: token });
            else report(token, "unknown");
          }
        }

        const measure = (text: string, fills: [string, ByBrand][]) => {
          const { is, node: at } = colors.fg.get(text)!;
          const all = fills.flatMap(([fill, on]) =>
            Object.keys(is).flatMap((brand) => modes.map((mode) => ({ fill, brand, mode, ratio: contrast(is[brand]![mode], on[brand]![mode]) }))),
          );
          const worst = all.sort((a, b) => a.ratio - b.ratio)[0];
          // Rounded down, or 4.49 would say "4.5, and it needs 4.5".
          if (worst && worst.ratio < least)
            report(at, "low", {
              text,
              fill: worst.fill,
              is: String(Math.floor(worst.ratio * 100) / 100),
              mode: worst.mode,
              brand: worst.brand,
              least: String(least),
              way: worst.mode === "light" ? "darker" : "lighter",
            });
        };
        // As in the system: `onX` is the text on `x`, and otherwise the one with the same name. A state without a text of its own has that of rest.
        const fillsOf = new Map<string, [string, ByBrand][]>();
        for (const [fill, { is }] of colors.bg) {
          const text = [fill, fill.replace(states, "")].flatMap((name) => [`on${capital(name)}`, name]).find((name) => colors.fg.has(name));
          if (text) fillsOf.set(text, [...(fillsOf.get(text) ?? []), [`bg.${fill}`, is]]);
        }
        // Text without a fill stands on the page or on a card.
        const surfaces = ["page", "default"].map((name): [string, ByBrand] => [`our bg.${name}`, ofCore("bg", name)!]);
        for (const text of colors.fg.keys()) measure(text, fillsOf.get(text) ?? surfaces);
      },
    };
  },
};
