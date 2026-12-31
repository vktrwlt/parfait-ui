import type { Rule } from "eslint";
import type { JSXAttribute, JSXOpeningElement, Property } from "estree-jsx";

export const library = "@parfait-ui/react";

/** The package, or one component of it: `@parfait-ui/react/button`. Tokens are no components. */
const isOurs = (from: unknown) => from === library || (typeof from === "string" && from.startsWith(`${library}/`) && from !== `${library}/tokens`);

/** Tracks which local names came from the design system, including renamed imports. */
export function trackImports() {
  const names = new Map<string, string>();
  return {
    listener: {
      ImportDeclaration(node) {
        if (!isOurs(node.source.value)) return;
        for (const s of node.specifiers)
          if (s.type === "ImportSpecifier") names.set(s.local.name, s.imported.type === "Identifier" ? s.imported.name : String(s.imported.value));
      },
    } satisfies Rule.RuleListener,
    /** `Button` or `Field.Input` for our components; undefined for anything else. */
    componentName({ name }: JSXOpeningElement): string | undefined {
      if (name.type === "JSXIdentifier") return names.get(name.name);
      if (name.type === "JSXMemberExpression" && name.object.type === "JSXIdentifier") {
        const parent = names.get(name.object.name);
        return parent && `${parent}.${name.property.name}`;
      }
      return undefined;
    },
  };
}

export const attribute = (el: JSXOpeningElement, name: string) =>
  el.attributes.find((a): a is JSXAttribute => a.type === "JSXAttribute" && a.name.type === "JSXIdentifier" && a.name.name === name);

/** The attribute's value when it is plain text in the code. */
export function textOf(attr: JSXAttribute | undefined): string | undefined {
  const v = attr?.value;
  if (v?.type === "Literal") return String(v.value);
  if (v?.type === "JSXExpressionContainer" && v.expression.type === "Literal") return String(v.expression.value);
  return undefined;
}

/** The entries of `style={{ ... }}`, as far as the code shows them. */
export function styleEntries(attr: JSXAttribute | undefined): { name: string; node: Property }[] {
  const v = attr?.value;
  if (v?.type !== "JSXExpressionContainer" || v.expression.type !== "ObjectExpression") return [];
  return v.expression.properties.flatMap((p) => {
    if (p.type !== "Property" || p.computed) return [];
    if (p.key.type === "Identifier") return [{ name: p.key.name, node: p }];
    return p.key.type === "Literal" ? [{ name: String(p.key.value), node: p }] : [];
  });
}
