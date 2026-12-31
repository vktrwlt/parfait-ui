// A component with parts is ready to use through its props. Placing parts by hand is a last resort.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "vitest";

const { components } = JSON.parse(readFileSync("packages/react/docs/data.json", "utf8"));
const withParts = components.filter((c) => c.parts.length > 1);
/** The words for what a component is made of, the same everywhere. */
const words = ["label", "options", "items", "trigger", "title", "actions", "columns"];

test("every component with parts can be set up with props", () => {
  const without = withParts.filter((c) => !words.some((word) => c.parts[0].props[word])).map((c) => c.name);
  assert.deepEqual(without, [], `these have none of ${words.join(", ")}`);
});

test("no component needs its parts: none is required, and its guidance says what they are for", () => {
  for (const { name, parts, metadata } of withParts) {
    const { children } = parts[0].props;
    // A page or the text in a dialog is needed. Parts never are.
    assert.ok(
      !(children?.required && /\.[A-Z]/.test(children.description) && !/placed by hand/.test(children.description)),
      `${name}: children asks for parts`,
    );
    assert.ok(metadata.composition?.lastResort, `${name}: lastResort is missing`);
  }
});

const files = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && /\.(tsx|mdx)$/.test(e.name))
    .map((e) => join(e.parentPath, e.name));

test("examples, stories and pages don't place parts by hand", () => {
  // `Command.Dialog` and `Disclosure.Group` take `items` too, so they are ready-made themselves.
  const parts = withParts
    .flatMap((c) => c.parts.slice(1))
    .filter((p) => !p.props.items)
    .map((p) => p.name);
  const found = ["packages/react/patterns", "apps/storybook/stories", "apps/storybook/pages", "apps/storybook/guides", "apps/playground/src", "apps/site/src"]
    .filter((folder) => existsSync(folder))
    .flatMap(files)
    .concat(files("packages/react/src").filter((file) => /[\\/]examples[\\/]|\.stories\.tsx$/.test(file)))
    .filter((file) => !file.endsWith("Composition.stories.tsx"))
    .flatMap((file) => {
      const text = readFileSync(file, "utf8");
      return parts.filter((part) => new RegExp(`<${part.replace(".", "\\.")}\\b`).test(text)).map((part) => `${file}: ${part}`);
    });
  assert.deepEqual(found, [], "use the props. If they can't do it, add a prop, or show it in Composition.stories.tsx");
});
