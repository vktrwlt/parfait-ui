// The guidance in <Name>.metadata.ts. `pnpm build` already refuses gaps, choices that are gone and
// names that mean two components. This checks what comes out of it, and that a search finds things.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "vitest";
import { search } from "../../mcp/dist/search.js";

const docs = "packages/react/docs/";
const json = (file) => JSON.parse(readFileSync(docs + file, "utf8"));
const { components } = json("data.json");
const index = json("metadata/index.json");

test("every component has metadata, and no metadata is left over", () => {
  const files = readdirSync("packages/react/src", { recursive: true })
    .filter((f) => f.endsWith(".metadata.ts"))
    .map((f) => f.replaceAll("\\", "/"))
    .sort();
  assert.deepEqual(files, components.map(({ name }) => `${name}/${name}.metadata.ts`).sort());
  assert.deepEqual(
    index.map((c) => c.name),
    components.map((c) => c.name),
  );
  for (const { file, name } of index) assert.equal(json(`metadata/${file}`).component.name, name);
});

test("every story is on the docs page, says when to use it, and is named by what it shows", () => {
  for (const c of components) {
    const source = readFileSync(`packages/react/src/${c.name}/${c.name}.doc.stories.tsx`, "utf8");
    // In the sidebar: the Playground, then a story for each group, or the examples themselves when a page may have only one.
    const shown = [...readFileSync(`packages/react/src/${c.name}/${c.name}.stories.tsx`, "utf8").matchAll(/^export const (\w+)/gm)].map(([, name]) => name);
    assert.deepEqual(
      shown,
      ["Playground", ...(source.includes('tags: ["alone"]') ? [] : Object.keys(c.metadata.examples))],
      `${c.name}: stories in the sidebar`,
    );
    const examples = Object.assign({}, ...Object.values(c.metadata.examples));
    const stories = source
      .split(/^export const /m)
      .slice(1)
      .filter((s) => !/^Playground|tags: \["!autodocs"\]/.test(s))
      .map((s) => /^\w+/.exec(s)[0]);
    assert.deepEqual(Object.keys(examples).sort(), stories.sort(), c.name);
    assert.ok(stories.length > 1 && !stories.includes("Basic"), `${c.name} needs a story for each main choice`);
    for (const [name, e] of Object.entries(examples)) assert.match(e.when, /^(Use it |Pick |To compare|The same|Send the form).{8,}[.]$/, `${c.name} ${name}`);
  }
});

test("every input can be read-only, with an example of it", () => {
  // These do something at once, or hold other inputs.
  const without = ["Button", "ButtonGroup", "Fieldset", "Form", "ToggleButton", "ToggleGroup"];
  const inputs = JSON.parse(readFileSync("packages/react/groups.json", "utf8")).Inputs.filter((name) => !without.includes(name));
  assert.ok(inputs.length > 10);
  for (const c of components.filter((c) => inputs.includes(c.name)))
    assert.ok(
      Object.values(c.metadata.examples).some((group) => group.ReadOnly),
      `${c.name} needs \`isReadOnly\` and a story for it`,
    );
});

test("anti-patterns say what goes wrong and what to do instead", () => {
  for (const c of components)
    for (const a of c.metadata.usage.antiPatterns)
      for (const [part, text] of Object.entries(a)) {
        assert.ok(text.length > 8, `${c.name}: ${part} of "${a.scenario}"`);
        assert.doesNotMatch(text, /[^.]\.$/, `${c.name}: no full stop at the end of "${text}", it is added`);
      }
});

test("the pieces for search make sense alone and are small", () => {
  const chunks = readFileSync(docs + "chunks.jsonl", "utf8")
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  assert.equal(new Set(chunks.map((c) => c.id)).size, chunks.length);
  for (const c of chunks) {
    assert.ok(c.title && c.text.trim(), c.id);
    assert.ok(existsSync(docs + c.file), c.file);
    assert.ok(c.text.length < 6000, `${c.id} is ${c.text.length} characters`);
    if (c.component) assert.ok(c.title.includes(c.component) || c.section === "example", c.id);
  }
  for (const c of components)
    for (const section of ["overview", "usage", "avoid", "accessibility", "props"])
      assert.ok(
        chunks.some((x) => x.component === c.name && x.section === section),
        `${c.name} ${section}`,
      );
});

/** Asked the way someone would, and what must be among the three answers. */
const needs = {
  "let someone delete their account but double check first": "Dialog",
  "tell the user their changes were saved": "Toaster",
  "payment failed, they have to update their card": "Alert",
  "pick a country from 200": "ComboBox",
  "turn email notifications on and off": "Switch",
  "agree to the terms before signing up": "Checkbox",
  "three pricing plans, choose one": "RadioGroup",
  "attach a PDF": "FileField",
  "choose check-in and check-out dates": "DatePicker",
  "enter the 6 digit code we texted": "OtpField",
  "explain what an icon does on hover": "Tooltip",
  "actions for a table row behind three dots": "Menu",
  "nothing in the list yet": "Empty",
  "gray boxes while the page loads": "Skeleton",
  "how much storage is left": "Meter",
  "upload is 40% done": "ProgressBar",
  "frequently asked questions that expand": "Disclosure",
  "show invoice details without leaving the list": "Drawer",
  "switch between list and board view": "ToggleGroup",
  "sort and filter a big table of orders": "DataTable",
  "open everything with ctrl+k": "Command",
  "user photo with initials as a fallback": "Avatar",
  "overlapping faces of everyone on a project": "AvatarGroup",
  "show active filters that can be removed": "TagGroup",
  "mark a task as overdue": "Badge",
  "dark mode toggle for the whole app": "Provider",
  "navigation down the left side of my app": "Sidebar",
  "links across the top of a marketing site": "NavigationMenu",
  "show where a page sits in the folder structure": "Breadcrumbs",
  "a help page with headings and paragraphs": "Stack",
  "numbered steps to follow": "List",
  "write a long comment": "Field",
  "assign several people to a task": "MultiSelect",
  "set the volume": "Slider",
  "put buttons next to each other with space between": "Stack",
  "three cards in equal columns": "Grid",
  "copy a terminal command": "CodeBlock",
  "a price in euros": "NumberField",
  "small panel with filters next to a button": "Popover",
  "what time does the meeting start": "TimeField",
  "drag the line between two panes": "Resizable",
  "swipe through photos": "Carousel",
  "preview a profile when hovering a name": "HoverCard",
};
test("a search in plain words finds the component", () => {
  const lost = Object.entries(needs)
    .map(([need, name]) => [
      need,
      name,
      search(components, need)
        .slice(0, 3)
        .map((c) => c.name),
    ])
    .filter(([, name, found]) => !found.includes(name));
  assert.deepEqual(lost, []);
  const first = Object.entries(needs).filter(([need, name]) => search(components, need)[0]?.name === name).length;
  assert.ok(first >= Object.keys(needs).length * 0.8, `only ${first} of ${Object.keys(needs).length} come first`);
  assert.deepEqual(search(components, "hologram"), []);
});
