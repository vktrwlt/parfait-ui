import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, test } from "vitest";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { defaultBrand, palettes } from "../../tokens/dist/index.js";

const root = fileURLToPath(new URL("../../..", import.meta.url));
const cli = join(root, "packages/mcp/dist/cli.js");

async function connect(cwd) {
  const client = new Client({ name: "test", version: "1.0.0" });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [cli], cwd }));
  return client;
}
let client;
const call = async (name, args = {}) => {
  const r = await client.callTool({ name, arguments: args });
  return { text: r.content[0].text, isError: !!r.isError };
};
beforeAll(async () => {
  client = await connect(join(root, "apps/playground"));
});
afterAll(() => client.close());

test("offers six read-only tools and stays small", async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ["find_component", "get_component", "get_decisions", "get_examples", "get_tokens", "list_components"]);
  assert.ok(tools.every((t) => t.annotations.readOnlyHint));
  assert.ok(JSON.stringify(tools).length < 4500, `tool definitions are ${JSON.stringify(tools).length} characters`);
});

test("uses the project's installed docs, or the bundled copy elsewhere", async () => {
  assert.match(client.getInstructions(), /the version installed in this project/);
  const outside = await connect(mkdtempSync(join(tmpdir(), "parfait-mcp-")));
  assert.match(outside.getInstructions(), /own copy was not found/);
  await outside.close();
});

test("every component answer is complete but short", async () => {
  for (const name of [
    "Button",
    "Field",
    "Dialog",
    "Box",
    "Stack",
    "Grid",
    "Card",
    "Text",
    "Heading",
    "Link",
    "Badge",
    "Alert",
    "Checkbox",
    "Switch",
    "RadioGroup",
    "Select",
    "Menu",
    "Table",
    "Provider",
    "MultiSelect",
    "ComboBox",
    "NumberField",
    "SearchField",
    "DatePicker",
    "TimeField",
    "FileField",
    "Form",
    "CheckboxGroup",
    "Slider",
    "Fieldset",
    "ProgressBar",
    "Meter",
    "Spinner",
    "Tabs",
    "Disclosure",
    "Tooltip",
    "Popover",
    "Toaster",
    "Breadcrumbs",
    "Avatar",
    "AvatarGroup",
    "TagGroup",
    "Image",
    "Separator",
    "ButtonGroup",
    "ToggleButton",
    "ToggleGroup",
    "Kbd",
    "List",
    "HoverCard",
    "ContextMenu",
    "Menubar",
    "Drawer",
    "Command",
    "OtpField",
    "Skeleton",
    "Empty",
    "Item",
    "Pagination",
    "Calendar",
    "Carousel",
    "Resizable",
    "ScrollArea",
    "NavigationMenu",
    "Sidebar",
    "DataTable",
    "CodeBlock",
  ]) {
    const { text } = await call("get_component", { name });
    assert.match(text, new RegExp(`import \\{ ${name} \\} from "@parfait-ui/react"`));
    assert.match(text, /```tsx/);
    for (const part of ["When to use", "Avoid", "Accessibility"]) assert.ok(text.includes(`## ${part}`), `${name}: ${part}`);
    // It has by far the most props, and agents who miss one build a table by hand.
    const limit = name === "DataTable" ? 6400 : 5600;
    assert.ok(text.length < limit, `${name} is ${text.length} characters`);
  }
});

test("the colors of a box are listed once, not again for each state", async () => {
  const { text } = await call("get_component", { name: "Box", props: ["bg"] });
  assert.match(text, /"neutral" \|.*Hovered or Pressed after it, such as "neutralHovered"/);
  assert.doesNotMatch(text, /"controlHovered"|"controlPressed"/);
});

test("finds a component by the name React Aria gives it", async () => {
  // Left out: what we have nothing for, such as a tree or a toolbar, and the parts of its color picker.
  for (const [theirs, ours] of Object.entries({
    Autocomplete: "ComboBox",
    DateField: "DatePicker",
    DateRangePicker: "DatePicker",
    RangeCalendar: "Calendar",
    DisclosureGroup: "Disclosure",
    DropZone: "FileField",
    FileTrigger: "FileField",
    ListBox: "Select",
    Modal: "Dialog",
    TextField: "Field",
    TextArea: "Field",
    Toast: "Toaster",
    ToastRegion: "Toaster",
    ToggleButtonGroup: "ToggleGroup",
  }))
    assert.match((await call("get_component", { name: theirs })).text, new RegExp(`import \\{ ${ours} \\}`), theirs);
});

test("returns only the props asked for", async () => {
  const { text } = await call("get_component", { name: "Field", props: ["isInvalid", "isInvlid"] });
  assert.match(text, /^Field isInvalid: boolean/);
  assert.match(text, /no documented prop "isInvlid".*Did you mean isInvalid/);
  assert.ok(text.length < 300);
});

test("handles other names, typos and unknowns", async () => {
  assert.match((await call("get_component", { name: "Modal" })).text, /import \{ Dialog \}/);
  assert.match((await call("get_component", { name: "Dialog.Title" })).text, /import \{ Dialog \}[^]*only for a title[^]*## Dialog\.Title/);
  for (const [other, ours] of [
    ["HStack", "Stack"],
    ["Dropdown Menu", "Menu"],
    ["Radio", "RadioGroup"],
    ["Chip", "Badge"],
  ])
    assert.match((await call("get_component", { name: other })).text, new RegExp(`import \\{ ${ours} \\}`));
  const typo = await call("get_component", { name: "Buton" });
  assert.ok(typo.isError);
  assert.match(typo.text, /Did you mean Button/);
  const missing = await call("get_component", { name: "Hologram" });
  assert.doesNotMatch(missing.text, /Did you mean/);
  assert.match(missing.text, /Available: Alert, /);
});

test("says what to use when something is missing", async () => {
  for (const query of ["Pie chart", "Chat"]) assert.match((await call("get_examples", { query })).text, /This design system has no /, query);
  assert.match((await call("get_component", { name: "Pie chart" })).text, /no chart\. Use a Table/);
  for (const [other, ours] of [
    ["Accordion", "Disclosure"],
    ["Toast", "Toaster"],
    ["Autocomplete", "ComboBox"],
    ["Date range", "DatePicker"],
    ["Sheet", "Drawer"],
    ["Input OTP", "OtpField"],
    ["Data grid", "DataTable"],
    ["Loader", "Spinner"],
  ])
    assert.match((await call("get_component", { name: other })).text, new RegExp(`import \\{ ${ours}`), other);
  assert.match((await call("get_component", { name: "Textarea" })).text, /isMultiline/);
  assert.match((await call("get_component", { name: "ThemeProvider" })).text, /density: .*"compact"/);
  assert.match(
    (await call("get_tokens", { group: "inset" })).text,
    /--parfait-inset-surface: .+ compact, .+ normal, 40px|--parfait-inset-surface: .+ compact, .+ normal, .+ comfortable/,
  );
  assert.match((await call("get_component", { name: "Markdown" })).text, /in a Stack/);
  assert.match((await call("get_component", { name: "Alert" })).text, /title: ReactNode\./);
});

test("finds examples by plain words", async () => {
  assert.match((await call("get_examples", { query: "empty" })).text, /<Empty/);
  assert.match((await call("get_examples", { query: "sign up form" })).text, /SignUpForm/);
  assert.match((await call("get_examples", { query: "loading" })).text, /isPending/);
  assert.match((await call("get_examples", { query: "confirmation" })).text, /alertdialog/);
  assert.ok((await call("get_examples", { query: "hologram" })).isError);
});

test("lists tokens by group", async () => {
  const { text } = await call("get_tokens", { group: "bg" });
  const { accent600, accent300 } = palettes[defaultBrand];
  assert.match(text, new RegExp(`--parfait-bg-primary: The main action.+ ${accent600} light, ${accent300} dark`));
  assert.doesNotMatch(text, /--parfait-space/);
});

test("says which colors go together", async () => {
  const { text } = await call("get_tokens", { group: "bg" });
  assert.match(text, /^- on --parfait-bg-primary: --parfait-fg-on-primary$/m);
  assert.match(text, /^- on --parfait-bg-page: .*--parfait-fg-muted/m);
  assert.match((await call("get_tokens", { group: "fg" })).text, /^- --parfait-fg-on-inverse on: --parfait-bg-inverse, /m);
  assert.doesNotMatch((await call("get_tokens", { group: "gap" })).text, /measured/);
  // Once, not again for text and lines.
  assert.equal((await call("get_tokens")).text.match(/measured in light and dark/g).length, 1);
});

test("finds a component for a need, and says when to use another", async () => {
  const { text } = await call("find_component", { need: "pick several tags" });
  assert.match(text, /^MultiSelect: /);
  assert.match(text, /Instead: .*CheckboxGroup for a few options/);
  assert.ok(text.length < 1800, `${text.length} characters`);
  for (const need of ["a pie chart", "PieChart", "charts"]) assert.match((await call("find_component", { need })).text, /has no chart/, need);
  // These have "chat" and "chart" in them only across two words.
  for (const need of ["remove each attachment", "which artist to pick"]) assert.doesNotMatch((await call("find_component", { need })).text, /has no /, need);
  assert.ok((await call("find_component", { need: "hologram" })).isError);
});

// A keyword that is an everyday word, such as "first", takes over needs that have nothing to do with it.
test("everyday words in a need don't lead to the wrong component", async () => {
  for (const [need, name] of [
    ["ask before deleting a project", "Dialog"],
    ["choose first and last day of a trip", "DatePicker"],
    ["turn notifications on or off right away", "Switch"],
  ])
    assert.ok((await call("find_component", { need })).text.startsWith(`${name}: `), need);
});

test("says why, and which word of ours to use", async () => {
  const { text } = await call("get_decisions", { component: "Button" });
  assert.match(text, /No prop is called/);
  assert.match(text, /The price: /);
  assert.doesNotMatch(text, /React Aria Components does/);
  assert.match((await call("get_decisions", {})).text, /React Aria Components does/);
  assert.match((await call("get_component", { name: "Button", props: ["variant"] })).text, /Here that is appearance/);
  assert.match((await call("get_component", { name: "Tooltip" })).text, /Never in it: anything to press/);
});
