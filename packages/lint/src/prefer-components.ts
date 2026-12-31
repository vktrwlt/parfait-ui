import type { Rule } from "eslint";
import type { JSXOpeningElement } from "estree-jsx";
import { attribute, library, styleEntries, textOf } from "./jsx.js";
import { elements, inputs } from "./native.js";

function replacement(el: JSXOpeningElement): { found: string; use: string } | undefined {
  if (el.name.type !== "JSXIdentifier") return undefined;
  const tag = el.name.name;
  if (tag === "input") {
    const type = attribute(el, "type");
    // A type worked out at run time could be anything, so leave it alone.
    const value = type ? textOf(type) : "text";
    const use = value === undefined ? undefined : inputs[value];
    return use ? { found: value === "text" ? "a text <input>" : `<input type="${value}">`, use } : undefined;
  }
  // Without href it is only a place in the page.
  if (tag in elements && (tag !== "a" || attribute(el, "href"))) return { found: `<${tag}>`, use: elements[tag]! };
  // Only plain HTML elements reach here with a lowercase name.
  if (!/^[a-z]/.test(tag)) return undefined;
  const display = styleEntries(attribute(el, "style")).find((e) => e.name === "display")?.node.value;
  if (display?.type === "Literal" && (display.value === "flex" || display.value === "grid")) {
    const flex = display.value === "flex";
    return { found: `<${tag}> with display: ${display.value}`, use: flex ? "Stack" : "Grid, or Stack for one column" };
  }
  const role = textOf(attribute(el, "role"));
  if (role === "button") return { found: `<${tag} role="button">`, use: "Button" };
  if (role === "dialog" || role === "alertdialog") return { found: `<${tag} role="${role}">`, use: "Dialog" };
  return undefined;
}

export const preferComponents: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: { description: "Use the design system's components instead of rebuilding them in HTML" },
    schema: [],
    messages: { use: 'Use {{use}} from "{{library}}" instead of {{found}}. The styling and accessibility are built in.' },
  },
  create: (context) => ({
    JSXOpeningElement(el: JSXOpeningElement) {
      const r = replacement(el);
      if (r) context.report({ node: el as unknown as Rule.Node, messageId: "use", data: { ...r, library } });
    },
  }),
};
