import type { Rule } from "eslint";
import type { JSXOpeningElement } from "estree-jsx";
import { attribute, styleEntries, trackImports } from "./jsx.js";

/** Looks and spacing. Size and place in a parent, such as width and flex, are fine. */
const looks = /^(color|background|border|outline|boxShadow|font|letterSpacing|lineHeight|text|padding|margin|gap$|rowGap|columnGap|opacity|filter)/;
/** Layout components may have a height, for what fills its container, such as a ScrollArea. Others grow with their content. */
const tall = /^(height|minHeight)$/;
const layout = ["Box", "Stack", "Grid", "Card"];

const styleProps = "Use its props: padding, bg, color, border, radius, shadow.";

const instead: Record<string, string> = {
  Box: styleProps,
  Stack: styleProps,
  Grid: styleProps,
  Card: styleProps,
  Text: "Use its `size`, `color` and `weight` props.",
  Heading: "Use its `size` prop.",
  Badge: "Use its `tone` prop.",
  Alert: "Use its `tone` prop.",
  Button: "Use its `appearance` (primary, secondary, ghost, danger) and `size` (sm, md, lg) props.",
  Dialog: "Use its `size` prop (sm, md, lg).",
};

export const noRestyledComponents: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: { description: "Change how components look with their props, not with style" },
    schema: [],
    messages: {
      restyled:
        "Don't set {{props}} on {{name}} with `style`. {{instead}} For space around it, use the `gap` of a `Stack` or `Grid`, or the `padding` of a `Box`. `style` is only for its size and place, such as width.",
    },
  },
  create(context) {
    const imports = trackImports();
    return {
      ...imports.listener,
      JSXOpeningElement(el: JSXOpeningElement) {
        const name = imports.componentName(el);
        if (!name) return;
        const style = attribute(el, "style");
        const props = styleEntries(style)
          .map((e) => e.name)
          .filter((n) => looks.test(n) || (tall.test(n) && !layout.includes(name)));
        if (props.length)
          context.report({
            node: style as unknown as Rule.Node,
            messageId: "restyled",
            data: { name, props: props.join(", "), instead: instead[name] ?? "Its look belongs to the brand, and is the same in every product." },
          });
      },
    };
  },
};
