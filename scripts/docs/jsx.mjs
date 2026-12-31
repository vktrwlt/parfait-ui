// Reads which components a file uses, for the build.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript-api";

/** Every .tsx and .jsx file in a folder, without what is installed or built. */
export const sourcesIn = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    /^(node_modules|dist|build|coverage|\..+)$/.test(e.name)
      ? []
      : e.isDirectory()
        ? sourcesIn(join(dir, e.name))
        : /\.[jt]sx$/.test(e.name)
          ? [join(dir, e.name)]
          : [],
  );

/** Their content is drawn over the page, not where it is written. */
const floating = ["Dialog", "Drawer", "HoverCard", "Menu", "Popover", "Tooltip"];

/**
 * The elements in a file, from top to bottom. `component` is our name for it, whatever the file calls it, and
 * undefined for anything else. `inside` has the components whose children it is in, so not those it is a prop of.
 */
export function elementsIn(file, text = readFileSync(file, "utf8")) {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const ours = new Map(),
    imports = [];
  for (const s of source.statements)
    if (
      ts.isImportDeclaration(s) &&
      s.moduleSpecifier.text === "@parfait-ui/react" &&
      s.importClause?.namedBindings &&
      ts.isNamedImports(s.importClause.namedBindings)
    )
      for (const e of s.importClause.namedBindings.elements) {
        ours.set(e.name.text, (e.propertyName ?? e.name).text);
        imports.push(e);
      }
  const elements = [];
  (function visit(node, inside) {
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      const open = ts.isJsxElement(node) ? node.openingElement : node;
      const tag = open.tagName.getText(source),
        [first, ...rest] = tag.split(".");
      const component = ours.has(first) ? [ours.get(first), ...rest].join(".") : undefined;
      const props = Object.fromEntries(open.attributes.properties.filter(ts.isJsxAttribute).map((a) => [a.name.getText(source), a]));
      elements.push({ tag, component, props, inside, node, line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1 });
      visit(open.attributes, inside);
      if (ts.isJsxElement(node))
        node.children.forEach((child) => visit(child, component ? [...(floating.includes(component) ? [] : inside), component] : inside));
      return;
    }
    // What is in a prop is somewhere else on the page: the button of a dialog isn't in the dialog.
    if (ts.isJsxAttribute(node)) return node.initializer && visit(node.initializer, []);
    ts.forEachChild(node, (child) => visit(child, inside));
  })(source, []);
  return { source, elements, imports };
}
