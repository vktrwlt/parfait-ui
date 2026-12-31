// What other tools and agents read besides the docs: token files, contrast, the schema and usage.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "vitest";
import { brandComponents, brandVars, brands, component, defaultBrand, densityVars, sharedColors, themeStyles } from "../../tokens/dist/index.js";
import { apart, cssName, difference, ratio } from "../../../scripts/docs/design-tokens.mjs";
import { elementsIn } from "../../../scripts/docs/jsx.mjs";
import { schema } from "../../../scripts/docs/metadata-schema.mjs";

const docs = "packages/react/docs/";
const json = (file) => JSON.parse(readFileSync(docs + file, "utf8"));

const source = (file) => JSON.parse(readFileSync(`packages/tokens/src/${file}`, "utf8"));
/** Follows the resolver as a design tool would, and gives every token its final value, by CSS name. */
function resolve(picked) {
  const r = source("tokens.resolver.json"),
    all = {};
  for (const { $ref } of r.resolutionOrder) {
    const [, kind, name] = $ref.split("/");
    for (const { $ref } of kind === "sets" ? r.sets[name].sources : r.modifiers[name].contexts[picked[name] ?? r.modifiers[name].default])
      for (const [group, found] of Object.entries(source($ref))) all[group] = typeof found === "string" ? found : { ...all[group], ...found };
  }
  const value = (v) => {
    const path = typeof v === "string" && /^\{(\w+)\.([\w-]+)\}$/.exec(v);
    if (!path) return v;
    assert.ok(all[path[1]]?.[path[2]], `${v} leads nowhere`);
    return value(all[path[1]][path[2]].$value);
  };
  const found = {};
  for (const [group, { $type: ofGroup, $description, ...tokens }] of Object.entries(all)) {
    if (group.startsWith("$")) continue;
    for (const [name, t] of Object.entries(tokens)) {
      const $type = t.$type ?? ofGroup;
      assert.ok($type, `${group}.${name}`);
      assert.doesNotMatch(name, /[{}.]|^\$/);
      const css = cssName(group, name),
        v = value(t.$value);
      if ($type === "dimension") assert.ok(typeof v.value === "number" && ["px", "rem"].includes(v.unit), css);
      if ($type === "color") assert.ok(v.colorSpace === "srgb" && v.components.length === 3 && v.components.every((c) => c >= 0 && c <= 1), css);
      if (!["palette", "screen"].includes(group)) found[css] = { $type, value: v };
    }
  }
  return found;
}

test("the token files say the same as the CSS, in every mode and density", () => {
  for (const [i, theme] of ["light", "dark"].entries())
    for (const density of ["compact", "normal", "comfortable"]) {
      // A component token follows the one it points at.
      const follows = Object.fromEntries(
        Object.entries(component).flatMap(([group, values]) =>
          Object.entries(values).flatMap(([name, to]) => (typeof to === "string" ? [[cssName(group, name), `var(${cssName(...to.split("."))})`]] : [])),
        ),
      );
      const css = { ...themeStyles, ...sharedColors, ...brandVars[defaultBrand], ...densityVars[density], ...follows };
      const found = resolve({ theme, density });
      assert.deepEqual(
        Object.keys(css).filter((name) => !found[name] && !/^--parfait-(raw|brand)-/.test(name)),
        [],
      );
      const plain = (v) => {
        const to = /^var\((.+)\)$/.exec(v);
        return to ? plain(css[to[1]]) : v;
      };
      for (const [name, { $type, value }] of Object.entries(found)) {
        if ($type === "dimension") assert.equal(`${value.value}${value.unit}`, plain(css[name]), name);
        if ($type === "color" && value.hex) assert.equal(value.hex, plain(/^light-dark\((.+), (.+)\)$/.exec(plain(css[name]))[i + 1]), name);
      }
    }
});

test("the token files have the colors of every brand", () => {
  for (const [brand, groups] of Object.entries(brands))
    for (const [i, theme] of ["light", "dark"].entries()) {
      const found = resolve({ brand, theme, density: "normal" });
      for (const [group, names] of Object.entries(groups))
        for (const [name, both] of Object.entries(names)) {
          const { value } = found[cssName(group, name)];
          if (value.hex) assert.equal(value.hex, /^light-dark\((.+), (.+)\)$/.exec(both)[i + 1], `${brand} ${name}`);
        }
    }
});

test("saving and deleting never look alike, also to people who are color blind", () => {
  const least = (a, b) => Math.min(...Object.values(difference(a, b)));
  assert.ok(least("#000000", "#ffffff") > 99);
  assert.ok(least("#ffa19a", "#f5a3cb") < apart, "two pinks look alike");
  // As the brand has them: in a red one, one of the two follows another color.
  for (const [brand, colors] of Object.entries(brands))
    for (const i of [1, 2]) {
      const { bgPrimary, bgDanger } = brandComponents[brand].button;
      const [save, remove] = [bgPrimary, bgDanger].map((path) => {
        const [group, name] = path.split(".");
        return /^light-dark\((.+), (.+)\)$/.exec(colors[group][name])[i];
      });
      assert.ok(least(save, remove) >= apart, `${save} and ${remove}`);
    }
});

test("contrast is measured as WCAG does", () => {
  assert.equal(ratio("#000000", "#ffffff"), 21);
  assert.ok(Math.abs(ratio("#777777", "#ffffff") - 4.48) < 0.01);
  for (const c of json("data.json").contrast) assert.ok(c.light >= c.least && c.dark >= c.least, `${c.color} on ${c.on}`);
});

test("the schema accepts every component, and refuses a mistake", () => {
  const files = json("metadata/index.json").map((c) => c.file);
  assert.equal(files.length, 67);
  for (const file of files) assert.ok(schema.safeParse(json(`metadata/${file}`)).success, file);
  const button = json("metadata/button.json");
  assert.ok(!schema.safeParse({ ...button, variant: {} }).success);
  assert.ok(!schema.safeParse({ ...button, usage: { ...button.usage, antiPatterns: [{ scenario: "x" }] } }).success);
  assert.equal(json("metadata/schema.json").$schema, "https://json-schema.org/draft/2020-12/schema");
});

const linksIn = (file) => [...readFileSync(file, "utf8").matchAll(/\]\(([^)#]+)\)/g)].map((m) => m[1]).filter((l) => !/^https?:/.test(l));

test("what llms.txt names is there", () => {
  const links = linksIn(docs + "llms.txt");
  assert.ok(links.length > 3);
  for (const link of links) assert.ok(existsSync(join(docs, link)), link);
  const list = readFileSync(docs + "llms.txt", "utf8").split("\n## Components\n")[1];
  const named = [...list.matchAll(/^- (\w+): /gm)].map(([, name]) => name.replace(/(?<=[a-z])(?=[A-Z])/g, "-").toLowerCase());
  assert.deepEqual(named.map((name) => `${name}.md`).sort(), readdirSync(docs + "components").sort());
});

test("agents can open several pages before an answer gets cut off, at about 30,000 characters", () => {
  const size = (file) => readFileSync(docs + file, "utf8").length;
  // Every agent reads it, whatever it builds.
  assert.ok(size("llms.txt") < 10500, `llms.txt is ${size("llms.txt")} characters`);
  for (const file of readdirSync(docs + "components")) {
    // The one with the most props, as in the lookup server's test.
    const limit = file === "data-table.md" ? 9000 : 7400;
    assert.ok(size(`components/${file}`) < limit, `${file} is ${size(`components/${file}`)} characters`);
  }
});

test("AGENTS.md links only to what is in git, so it works before a build", () => {
  const made = readFileSync(".gitignore", "utf8")
    .split(/\r?\n/)
    .filter((line) => /^[\w-]+(\/|$)/.test(line));
  assert.ok(made.includes(docs.slice(0, -1)));
  const links = linksIn("AGENTS.md");
  assert.ok(links.length > 4);
  for (const link of links) {
    assert.ok(existsSync(link), link);
    for (const folder of made) assert.ok(!`/${link}/`.includes(`/${folder}/`), `${link} is made by a build, so it is missing on GitHub`);
  }
});

test("what is in a prop or floats over the page isn't inside", () => {
  const inside = (jsx, name) =>
    elementsIn("x.tsx", `import { Text, Link, Stack, Tooltip, Button, HoverCard } from "@parfait-ui/react"; const a = ${jsx};`).elements.find(
      (e) => e.component === name,
    ).inside;
  assert.deepEqual(inside("<Link><Button /></Link>", "Button"), ["Link"]);
  assert.deepEqual(inside("<Tooltip trigger={<Button />}>x</Tooltip>", "Button"), []);
  assert.deepEqual(inside("<Text><HoverCard trigger={<Link />}><Stack /></HoverCard></Text>", "Stack"), ["HoverCard"]);
});

test("no file in the metadata folder is left over", () => assert.equal(readdirSync(docs + "metadata").length, 69));

test("every prop says what it is for", () => {
  const root = new URL("../../../", import.meta.url);
  const data = JSON.parse(readFileSync(new URL("packages/react/docs/data.json", root), "utf8"));
  for (const c of data.components)
    for (const p of [...c.parts, ...c.shapes]) for (const [name, prop] of Object.entries(p.props)) assert.ok(prop.description, `${p.name}.${name}`);
});

test("on/off props say they are off, except where leaving them out means something else", () => {
  const { components } = JSON.parse(readFileSync(new URL("../docs/data.json", import.meta.url), "utf8"));
  const prop = (name, prop) => components.find((c) => c.name === name).parts[0].props[prop];
  for (const [name, off] of [
    ["Button", "isDisabled"],
    ["Field", "isRequired"],
    ["Stack", "wrap"],
    ["Dialog", "defaultOpen"],
  ])
    assert.equal(prop(name, off).default, "false", `${name}.${off}`);
  for (const [name, other] of [
    ["Dialog", "isOpen"],
    ["Checkbox", "isSelected"],
    ["Menu", "shouldFocusWrap"],
    ["Menu", "autoFocus"],
  ])
    assert.equal(prop(name, other).default, undefined, `${name}.${other}`);
});
