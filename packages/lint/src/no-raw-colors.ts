import { tokens, prefix } from "@parfait-ui/tokens";
import type { Rule } from "eslint";
import type { JSXOpeningElement, Node } from "estree-jsx";
import { attribute, styleEntries, textOf } from "./jsx.js";

const rawColor = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab|color)\([^)]*\)/i;
const colorProp = /color|^background$|^border|^outline|^fill$|^stroke$|shadow/i;
const colorName =
  /\b(?:white|black|gr[ae]y|silver|red|maroon|pink|orange|gold|yellow|olive|lime|green|teal|cyan|aqua|blue|navy|purple|violet|indigo|magenta|fuchsia|brown|beige|crimson|tomato|coral|salmon|(?:dark|light)[a-z]+)\b/i;

/** Without what only looks like a color: the name of a variable, such as var(--brand-red), and an address, such as url(/red.png). */
const visibleIn = (text: string) => text.replace(/url\(\s*(?:"[^"]*"|'[^']*'|[^)]*)\)?/gi, "").replace(/var\(\s*--[\w-]+/g, "");

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
type Group = "bg" | "fg" | "border";
const groups: Group[] = ["bg", "fg", "border"];
/** Each color's variables by purpose, since the same green is a fill, a text color and a line. */
const byValue = new Map<string, Partial<Record<Group, string>>>();
for (const group of groups)
  for (const [name, value] of Object.entries(tokens[group]))
    for (const hex of value.match(/#[0-9a-f]{6}/gi) ?? []) {
      const found = byValue.get(hex.toLowerCase()) ?? {};
      found[group] ??= `var(--${prefix}-${group}-${kebab(name)})`;
      byValue.set(hex.toLowerCase(), found);
    }

/** Which group a style property should take its color from. */
const groupFor = (property: string): Group => (/^border|^outline/i.test(property) ? "border" : /background/i.test(property) ? "bg" : "fg");

const longHex = (c: string) => c.toLowerCase().replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3");

/** Every piece of plain text inside a value, including both sides of `a ? b : c`. */
function texts(node: Node): { text: string; node: Node }[] {
  switch (node.type) {
    case "Literal":
      return typeof node.value === "string" ? [{ text: node.value, node }] : [];
    case "TemplateLiteral":
      return node.quasis.map((q) => ({ text: q.value.raw, node }));
    case "ConditionalExpression":
      return [...texts(node.consequent), ...texts(node.alternate)];
    case "LogicalExpression":
      return [...texts(node.left), ...texts(node.right)];
    default:
      return [];
  }
}

export const noRawColors: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: { description: "Use color variables, so UI works in light and dark mode" },
    schema: [],
    messages: {
      shadow: "Raw shadow color {{color}} won't switch between light and dark. Use a whole shadow: var(--{{prefix}}-shadow-md) or var(--{{prefix}}-shadow-lg).",
      match: "Raw color {{color}} won't switch between light and dark. Use {{token}}, which has this value.",
      raw: "Raw color {{color}} won't switch between light and dark. Use a variable: var(--{{prefix}}-{{group}}-…), where … is one of: {{names}}.",
    },
  },
  create(context) {
    const report = (node: Node, color: string, property: string) => {
      if (/shadow/i.test(property)) return context.report({ node: node as Rule.Node, messageId: "shadow", data: { color, prefix } });
      const group = groupFor(property);
      const token = byValue.get(longHex(color))?.[group];
      const names = Object.keys(tokens[group]).map(kebab).join(", ");
      context.report({
        node: node as Rule.Node,
        ...(token ? { messageId: "match", data: { color, token } } : { messageId: "raw", data: { color, prefix, group, names } }),
      });
    };
    return {
      JSXOpeningElement(el: JSXOpeningElement) {
        for (const { name, node } of styleEntries(attribute(el, "style")))
          for (const { text, node: at } of texts(node.value)) {
            const visible = visibleIn(text);
            const found = rawColor.exec(visible) ?? (colorProp.test(name) ? colorName.exec(visible) : null);
            if (found) report(at, found[0], name);
          }
        // Utility classes with a color typed in, such as bg-[#fff].
        const className = attribute(el, "className");
        const inClass = /([\w-]*)-\[[^\]]*\]/g;
        for (const [chunk, utility] of (textOf(className) ?? "").matchAll(inClass)) {
          const found = rawColor.exec(visibleIn(chunk));
          if (found) report(className!, found[0], utility === "bg" ? "background" : utility!);
        }
      },
    };
  },
};
