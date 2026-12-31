// The rule: Box, Stack, Grid and Card give access to the tokens. Every other component decides its own
// spacing, from tokens named by purpose, and changes only through its own props.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "vitest";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { component, componentSizes, cssName, densities, screens, tokens, vars } from "../../tokens/dist/index.js";
import { leftovers } from "../../../scripts/clean-dist.mjs";
import release from "../../../release.config.mjs";

const styles = new URL("../src/", import.meta.url);
const data = JSON.parse(readFileSync(new URL("../../react/docs/data.json", import.meta.url)));
const layout = ["Box", "Stack", "Grid", "Card"];
const layoutFile = "box.css.ts";
const files = readdirSync(styles).filter((f) => f.endsWith(".css.ts"));

/** A size in pixels, also when it points at a step of the scale. */
const steps = new Map(["space", "sizing"].flatMap((group) => Object.entries(tokens[group]).map(([name, value]) => [`var(${cssName(group, name)})`, value])));
const px = (value) => parseFloat(steps.get(value) ?? value);

test("only layout components have style props", () => {
  const styleProp = /^(margin|padding|gap|bg$|background|border|radius|shadow|width|height|maxWidth|minWidth|display)/;
  for (const component of data.components)
    for (const part of component.parts) {
      const found = Object.keys(part.props).filter((p) => styleProp.test(p));
      if (layout.includes(part.name)) assert.ok(found.length > 5, `${part.name} should have style props`);
      else assert.deepEqual(found, [], `${part.name} must not have style props`);
    }
});

test("props say what they change", () => {
  for (const component of data.components)
    for (const part of component.parts)
      assert.deepEqual(
        Object.keys(part.props).filter((p) => /^(variant|kind|mode|look|styling|theming|version|option)$/i.test(p)),
        [],
        `${part.name}: name the prop by what it changes, such as appearance, tone or size`,
      );
});

test("Text has only props about type", () => {
  const { props } = data.components.find((c) => c.name === "Text").parts[0];
  assert.deepEqual(Object.keys(props).sort(), ["align", "as", "children", "color", "data-testid", "size", "truncate", "weight"]);
});

test("components never take a step of the scale", () => {
  assert.ok(files.length > 8);
  for (const file of files.filter((f) => f !== layoutFile)) {
    const found = readFileSync(new URL(file, styles), "utf8").match(/vars\.(space|sizing)|radius\.(sm|md|lg|full)\b/g);
    assert.equal(found, null, `${file} should use a semantic token, or a component token`);
  }
});

test("components never write spacing or type sizes as raw values", () => {
  // Drawings and optical adjustments, where the number belongs to one shape.
  const drawings = new Set(["marginInlineStart: -1 ", "paddingInline: 1,", "padding: 2,"]);
  const property =
    /\b(padding\w*|margin\w*|gap|rowGap|columnGap|minHeight|fontSize|fontWeight|lineHeight|letterSpacing|borderRadius): ([^,\n}]+(?:\([^\n]*?\))?[^,\n}]*)/g;
  for (const file of files.filter((f) => f !== layoutFile))
    for (const [whole, name, value] of readFileSync(new URL(file, styles), "utf8").matchAll(property)) {
      const raw = /^-?[1-9]/.test(value) || (/\d(px|em|rem)/.test(value) && !/vars\.|oneLine/.test(value));
      const known = [...drawings].some((d) => d.startsWith(whole));
      assert.ok(!raw || known, `${file}: ${name}: ${value} should be a token`);
    }
});

test("lines are whole steps of 4px, and widths are tokens", () => {
  for (const file of files.filter((f) => f !== layoutFile)) {
    const source = readFileSync(new URL(file, styles), "utf8");
    assert.doesNotMatch(
      source,
      /lineHeight: vars\.lineHeight\.(control|heading|display)/,
      `${file}: use oneLine or onGrid, or small text gets lines of 17.5px`,
    );
    assert.doesNotMatch(source, /\b(width|maxWidth): \W*(min\()?[2-9]\d\d/, `${file}: use a step of width`);
  }
});

test("every purpose token is used, and points at the scale where one fits", () => {
  // `oneLine` and `onGrid` are in a file of their own. The icons set their size themselves.
  const source =
    [...files, "layered.ts"].map((f) => readFileSync(new URL(f, styles), "utf8")).join("\n") +
    readFileSync(new URL("../../icons/src/icon.tsx", import.meta.url), "utf8").replace(
      /size-icon(?:-(\w)(\w+))?/g,
      (_, first = "", rest = "") => ` size.icon${first.toUpperCase()}${rest}`,
    );
  for (const group of ["inset", "gap", "size", "fontWeight", "lineHeight", "letterSpacing", "easing", "opacity"])
    for (const name of Object.keys(tokens[group]))
      assert.match(source, new RegExp(`\\b${group}\\.${name}\\b`), `${group}.${name} is not used by any component`);
  for (const [group, values] of Object.entries(densities.normal))
    for (const name of Object.keys(values)) {
      const [compact, normal, comfortable] = ["compact", "normal", "comfortable"].map((d) => px(densities[d][group][name]));
      assert.ok(compact > 0 && compact <= normal && normal <= comfortable, `${group}.${name}: ${compact}, ${normal}, ${comfortable}`);
      assert.ok(steps.has(values[name]), `${group}.${name} should point at the scale`);
    }
});

test("component tokens follow a semantic one, or hold a size of their own", () => {
  const source = files.map((f) => readFileSync(new URL(f, styles), "utf8")).join("\n");
  for (const group of Object.keys(vars).filter((g) => !(g in tokens)))
    for (const name of Object.keys(vars[group])) {
      assert.match(name, /^(bg|fg|border|radius|shadow|padding|size)([A-Z][a-z]*)*$/, `${group}.${name} should start with its property`);
      assert.match(source, new RegExp(`\\bvars\\.${group}\\.${name}\\b`), `${group}.${name} is not used by any component`);
      const value = component[group]?.[name];
      if (!value) {
        const [compact, normal, comfortable] = ["compact", "normal", "comfortable"].map((d) => px(componentSizes[d][group][name]));
        assert.ok(compact > 0 && compact <= normal && normal <= comfortable, `${group}.${name}: ${compact}, ${normal}, ${comfortable}`);
        continue;
      }
      const [to, purpose] = value.split(".");
      assert.ok(tokens[to]?.[purpose], `${group}.${name} points at ${value}`);
      assert.equal(vars[group][name], `var(${cssName(group, name)}, var(${cssName(to, purpose)}))`);
    }
});

test("screen widths come from the token files", () => {
  assert.deepEqual(Object.keys(screens), ["sm", "md", "lg"]);
  for (const folder of ["styles", "react"]) {
    const src = new URL(`../../../packages/${folder}/src/`, import.meta.url);
    for (const file of readdirSync(src, { recursive: true }).filter((f) => /\.tsx?$/.test(f) && !/[\\/]examples[\\/]|\.(stories|test)\.tsx$/.test(f)))
      assert.doesNotMatch(
        readFileSync(new URL(file.replaceAll("\\", "/"), src), "utf8"),
        /\((?:(?:min|max)-width: ?|width ?[<>]=? ?)\d/,
        `${file} has a screen width of its own. Use media from screens.ts`,
      );
  }
  // Agents get the numbers in the rules, because CSS can't read them from a variable.
  const said = [...data.guide.matchAll(/`(sm|md|lg)` (?:is )?from (\d+)px/g)].map(([, name, width]) => [name, Number(width)]);
  assert.deepEqual(Object.fromEntries(said), { ...screens });
});

test("nothing ships that has no source", () => {
  for (const name of ["tokens", "styles", "react", "mcp", "lint"])
    assert.deepEqual(leftovers(fileURLToPath(new URL(`../../../packages/${name}`, import.meta.url))), []);
});

test("every package that is released brings all it needs", () => {
  const root = new URL("../../../", import.meta.url);
  const released = release.plugins.flatMap((plugin) => (plugin[0] === "@semantic-release/npm" ? [plugin[1].pkgRoot] : []));
  assert.ok(released.length > 3);
  const versions = new Set();
  for (const folder of released) {
    const pkg = JSON.parse(readFileSync(new URL(`${folder}/package.json`, root), "utf8"));
    versions.add(pkg.version);
    assert.deepEqual(
      Object.entries({ ...pkg.dependencies, ...pkg.peerDependencies }).filter(([, version]) => version.startsWith("workspace:")),
      [],
      `${folder}: an app can't install these`,
    );
    assert.ok(existsSync(new URL(`${folder}/README.md`, root)), `${folder} has no README.md`);
    for (const file of ["dist", "CHANGELOG.md"]) assert.ok(pkg.files.includes(file), `${folder} leaves out ${file}`);
    for (const file of readdirSync(new URL(`${folder}/dist`, root), { recursive: true }).filter((file) => /\.(c?js|d\.ts)$/.test(file)))
      assert.doesNotMatch(
        readFileSync(new URL(`${folder}/dist/${file.replaceAll("\\", "/")}`, root), "utf8"),
        /(from |require\(|^import )["']@parfait-ui\/(tokens|styles)/m,
        `${folder}/dist/${file} needs a package that isn't released`,
      );
  }
  assert.equal(versions.size, 1, "they share one version");
});

test("a release runs on every version of Node that the project allows", () => {
  const tool = createRequire(createRequire(import.meta.url).resolve("semantic-release/package.json"));
  const ours = JSON.parse(readFileSync(new URL("../../../package.json", import.meta.url), "utf8")).engines.node,
    theirs = tool("./package.json").engines.node;
  assert.ok(tool("semver").subset(ours, theirs), `semantic-release needs ${theirs}, and package.json allows ${ours}`);
});

test("distances compare as Foundations/Spacing says, at every density", () => {
  for (const [name, { gap }] of Object.entries(densities)) {
    assert.equal(px(gap.fields), 4 * px(gap.label), `${name}: a label is four times closer to its input than to the field above`);
    assert.equal(px(gap.actions), px(gap.section), `${name}: the buttons below a form are as far as its sections`);
    // The ring is 2px, and 2px from the button, on both sides.
    assert.ok(px(gap.inline) >= 8, `${name}: focus rings side by side don't touch`);
  }
  const all = Object.values(densities).map((density) => density.gap);
  for (const a in all[0])
    for (const b in all[0])
      assert.ok(
        !(all.some((gap) => px(gap[a]) < px(gap[b])) && all.some((gap) => px(gap[a]) > px(gap[b]))),
        `${a} is closer than ${b} at one density and further at another`,
      );
});

test("the scales grow as Foundations says", () => {
  const space = Object.values(tokens.space)
    .map(parseFloat)
    .filter(Boolean)
    .sort((a, b) => a - b);
  for (const [i, size] of space.slice(1).entries()) assert.ok(size / space[i] >= 1.2, `${space[i]}px and ${size}px are too close to tell apart`);
  // A major second from 16px, rounded down.
  const step = (n) => {
    const exact = 16 * 1.125 ** n;
    const unit = exact < 24 ? 2 : 4;
    return Math.floor(exact / unit) * unit;
  };
  const scale = Array.from({ length: 16 }, (_, i) => step(i - 2));
  for (const [name, size] of Object.entries(tokens.fontSize)) assert.ok(scale.includes(parseFloat(size) * 16), `fontSize.${name} is not a step of 1.125`);
});

test("no other design system is named, except where they are compared: the reasons are our own", () => {
  const others =
    /\b(Material (Design|UI|Web|3)|Material's|MUI|Carbon|Polaris|Primer|Spectrum|Atlassian|Fluent|Axiom|Optimizely|Hero ?UI|shadcn|Chakra|Radix|Mantine|Ant Design|Tailwind)\b|(as|in) Material\b/i;
  const root = fileURLToPath(new URL("../../../", import.meta.url));
  const texts = [
    "CLAUDE.md",
    "AGENTS.md",
    "README.md",
    ...["apps/storybook", "packages/react", "packages/styles/src", "packages/tokens/src", "packages/lint/src", "packages/mcp/src", "scripts"].flatMap(
      (folder) =>
        readdirSync(root + folder, { recursive: true })
          .map((file) => `${folder}/${file.replaceAll("\\", "/")}`)
          .filter((file) => /\.(mdx?|tsx?|mjs|json|jsonl|txt|css)$/.test(file) && !/\/(node_modules|dist|\.turbo)\/|\/StrictOrOpen\.mdx$/.test(file)),
    ),
  ];
  assert.ok(texts.length > 300);
  const found = texts.flatMap((file) =>
    readFileSync(root + file, "utf8")
      .split("\n")
      .flatMap((line, i) => (others.test(line) ? [`${file}:${i + 1} ${others.exec(line)[0]}`] : [])),
  );
  assert.deepEqual(found, []);
});

test("the guide has every state prop, in the order in which they win", () => {
  const code = readFileSync(new URL("../src/states.css.ts", import.meta.url), "utf8");
  const guide = readFileSync(new URL("../../../apps/storybook/guides/foundations/States.mdx", import.meta.url), "utf8");
  // Those of a group and a peer are named by their ends.
  const names = [...code.matchAll(/^ {4}(_\w+):/gm)].map(([, name]) => name);
  const own = names.filter((name) => !/^_(group|peer)/.test(name));
  const table = guide.slice(guide.indexOf("| Kind | Props |"), guide.indexOf("- **What it is** comes"));
  assert.ok(own.length > 50, "found the props");
  assert.deepEqual(
    [...table.matchAll(/`(_\w+)`/g)].map(([, name]) => name),
    own,
  );
  for (const name of names.filter((n) => !own.includes(n))) assert.ok(guide.includes(`\`${name.replace(/^_(group|peer)/, "")}\``), name);
});
