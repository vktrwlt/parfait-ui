import { prefix } from "@parfait-ui/tokens";
import type { Rule } from "eslint";
import type { Node, Property } from "estree-jsx";
import { instead, themeChanges } from "./changes.js";

const start = `--${prefix}-`;
/** The name in `"--parfait-x"`, or its start in `--parfait-${x}`. */
const nameIn = (node: Node | undefined) => {
  const text = node?.type === "Literal" ? node.value : node?.type === "TemplateLiteral" ? node.quasis[0]!.value.raw : undefined;
  return typeof text === "string" && text.startsWith(start) ? text : undefined;
};

export const noThemeChanges: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: { description: "Leave the theme as it is, and add tokens instead" },
    schema: [],
    messages: { changed: "Don't change {{name}}. {{instead}}" },
  },
  create(context) {
    const report = (node: Node, name: string) => context.report({ node: node as Rule.Node, messageId: "changed", data: { name, instead: instead("It") } });
    const inText = (node: Node, text: string) => {
      const found = themeChanges(text)[0];
      if (found) report(node, found.name);
    };
    return {
      // `style={{ "--parfait-x": … }}`, and the `vars` of a style library.
      Property(node: Property & { parent?: Node }) {
        const name = nameIn(node.key);
        if (name && node.parent?.type === "ObjectExpression") report(node.key, name);
      },
      CallExpression(node) {
        const { callee } = node;
        if (callee.type !== "MemberExpression" || callee.property.type !== "Identifier" || callee.property.name !== "setProperty") return;
        const name = nameIn(node.arguments[0] as Node);
        if (name) report(node.arguments[0] as Node, name);
      },
      // CSS written in code.
      TemplateElement(node) {
        inText(node, node.value.raw);
      },
      Literal(node) {
        if (typeof node.value === "string") inText(node, node.value);
      },
    };
  },
};
