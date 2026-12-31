// What we send to Figma, against the code it is a copy of. Figma itself isn't needed.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";

const read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n");
const { light, dark } = JSON.parse(read("packages/tokens/dist/figma.json"));
const props = Object.fromEntries(JSON.parse(read("packages/react/docs/data.json")).components.map((c) => [c.name, c]));

test("both themes have the same variables, and each leads to a value", () => {
  assert.ok(light.variables.length > 300);
  const shape = ({ variables }) => variables.map(({ name, type, in: collection, css }) => `${collection} ${name} ${type} ${css}`);
  assert.deepEqual(shape(light), shape(dark));
  for (const { variables } of [light, dark]) {
    const all = new Map(variables.map((v) => [v.name, v]));
    assert.equal(all.size, variables.length, "two have one name");
    for (const start of variables) {
      let v = start;
      for (let steps = 0; v.to; steps++) {
        assert.ok(all.has(v.to) && steps < 5, `${start.name} leads to ${v.to}`);
        v = all.get(v.to);
      }
      assert.ok(v.value !== undefined && v.type === start.type, start.name);
    }
  }
});

test("people pick by purpose: raw values are hidden, and the rest shows only where it fits", () => {
  for (const { name, in: collection, scopes } of light.variables) assert.equal(scopes.length === 0, collection === "Primitives", name);
});

test("a variable has the name it has in CSS", () => {
  const css = read("packages/react/dist/styles.css");
  for (const { css: use } of light.variables.filter((v) => v.in === "Color")) assert.ok(css.includes(`${/--[\w-]+/.exec(use)[0]}:`), use);
});

test("the text styles are the sizes that Text and Heading have", () => {
  const [text, heading] = read("packages/styles/src/text.css.ts").split("export const heading");
  const sizes = (code) => [...code.matchAll(/^ {6}(\w+): (?:layered\(\{ fontSize|display\()/gm)].map(([, size]) => size).sort();
  const sent = (kind) => [...new Set(light.texts.filter((t) => t.name.startsWith(kind)).map((t) => t.size.split("/")[1]))].sort();
  // `headline` as plain text is for numbers, which nobody has needed there yet.
  assert.deepEqual(
    sent("Text/"),
    sizes(text).filter((size) => size !== "headline"),
  );
  assert.deepEqual(sent("Heading/"), sizes(heading));
  for (const [, size, space] of heading.matchAll(/^ {6}(\w+): layered\(.*letterSpacing: "(-[\d.]+)em"/gm))
    assert.equal(light.texts.find((t) => t.name === `Heading/${size}`).letters, Number(space) * 100, size);
  for (const { name, line } of light.texts) assert.equal(line % 4, 0, name);
});

/** Does what Figma does with one of our files, for a component that somebody picked. */
function codeOf(name, picked) {
  const icon = { type: "INSTANCE", executeTemplate: () => ({ example: "<IconPlus />" }) };
  const known = (key) => {
    if (!(key in picked)) throw new Error(`${name} has no ${key} in Figma`);
    return picked[key];
  };
  const figma = {
    code: (parts, ...values) => parts.reduce((all, part, i) => all + values[i - 1] + part),
    selectedInstance: {
      getString: known,
      getInstanceSwap: (key) => known(key) && icon,
      getBoolean: (key, words) => (words ? words[known(key)] : known(key)),
      getEnum: (key, words) => {
        if (!(known(key) in words)) throw new Error(`${name} doesn't know ${key}=${picked[key]}`);
        return words[picked[key]];
      },
    },
  };
  const code = read(`packages/react/src/${name}/${name}.figma.ts`)
    .replace(/^import .*\n/m, "")
    .replace("(name: string)", "(name)")
    .replace("export default", "return");
  return new Function("figma", code)(figma);
}
const every = (choices) =>
  Object.entries(choices).reduce((all, [key, values]) => all.flatMap((one) => values.map((value) => ({ ...one, [key]: value }))), [{}]);

test("each drawing becomes code that works", () => {
  const buttons = every({
    appearance: ["primary", "secondary", "ghost", "danger"],
    size: ["sm", "md", "lg"],
    state: ["rest", "hovered", "pressed", "focused", "disabled", "pending"],
    hasIcon: [false, true],
    icon: [true],
    children: ["Save"],
  });
  const words = { label: ["Email"], placeholder: ["name@company.com"], value: ["ada@company.com"], description: ["Help"], errorMessage: ["Wrong"] };
  const fields = every({
    state: ["rest", "hovered", "focused", "invalid", "readOnly", "disabled"],
    hasValue: ["true", "false"],
    isRequired: [false, true],
    hasDescription: [false, true],
    hasStart: [false, true],
    start: [true],
    ...words,
  });
  for (const [name, all] of [
    ["Button", buttons],
    ["Field", fields],
  ])
    for (const picked of all) {
      const { example, imports } = codeOf(name, picked);
      assert.doesNotMatch(example, /undefined|null|true|\[object/, example);
      const [, inside] = new RegExp(`^<${name}((?: \\w+(?:="[^"]*"|=\\{<\\w+ />\\})?)*)(?: /)?>`).exec(example) ?? assert.fail(example);
      for (const [, prop] of inside.matchAll(/ (\w+)(?==|(?= \w)|$)/g))
        assert.ok(JSON.stringify(props[name]).includes(`"${prop}"`), `${name} has no ${prop}: ${example}`);
      assert.deepEqual(imports, [`import { ${name} } from "@parfait-ui/react"`]);
    }
  assert.equal(codeOf("Button", buttons[0]).example, '<Button size="sm">Save</Button>');
});

test("every Code Connect file leads to a component, here and in Figma", () => {
  const { documentUrlSubstitutions: links } = JSON.parse(read("figma.config.json")).codeConnect;
  for (const name of ["Button", "Field"]) {
    const [, url, source] = /url=(.+)\n\/\/ source=(.+)\n/.exec(read(`packages/react/src/${name}/${name}.figma.ts`));
    assert.match(links[url], /^https:\/\/www\.figma\.com\/design\/.+node-id=\d+-\d+$/);
    assert.ok(existsSync(source), source);
  }
});
