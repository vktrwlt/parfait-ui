// The parts of the polish rule in CLAUDE.md that can be read from the styles.
// e2e/polish.spec.ts measures the rest on screen.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "vitest";
import { tokens } from "../../tokens/dist/index.js";

const root = new URL("../../../", import.meta.url);
const styles = new URL("packages/styles/src/", root);
const files = readdirSync(styles)
  .filter((f) => f.endsWith(".css.ts") && f !== "box.css.ts")
  .map((f) => [f, readFileSync(new URL(f, styles), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "")]);
/** Every value a property is given, in every file. */
const each = (property, check) => {
  let count = 0;
  for (const [file, source] of files)
    for (const [, value] of source.matchAll(new RegExp(`\\b${property}: (\`[^\`]*\`|"[^"]*"|[^,\\n}]+)`, "g"))) {
      count++;
      check(value, `${file}: ${property}: ${value}`);
    }
  assert.ok(count > 0, `no ${property} found, so this check reads nothing`);
};

test("colors come from tokens", () => {
  for (const [file, source] of files) assert.equal(source.match(/#[0-9a-f]{3,8}\b|\b(rgb|hsl|oklch)a?\(/gi), null, `${file} has a raw color`);
});

test("shadows come from tokens", () => each("boxShadow", (v, where) => assert.match(v, /^(vars\.)?shadow\.(sm|md|lg)$|^vars\.card\.shadow$|^"none"$/, where)));

test("there is one focus ring", () =>
  // `outline: layered(…)` is a choice of a prop, not the ring.
  each("outline", (v, where) => v.startsWith("layered(") || assert.match(v, /^"none"$|^`2px solid \$\{(vars\.)?border\.focus\}`$/, where)));

test("there is one look for disabled", () => {
  for (const [file, source] of files)
    for (const [, opacity] of source
      .replace(/"\[data-disabled\] > &\[data-disabled\]": \{ opacity: 1 \}/, "")
      .matchAll(/data-disabled\][^{]*\{[^}]*?opacity: ([\w.]+)/g))
      assert.equal(opacity, "vars.opacity.disabled", `${file}: disabled is opacity.disabled`);
  // Hidden or not is 0 or 1. Only a drawing that pulses fades by itself.
  for (const [file, source] of files) assert.doesNotMatch(source.replace(/keyframes\(.*\)/g, ""), /opacity: 0?\.\d/, `${file}: use opacity.disabled`);
  // Half of a half can hardly be seen.
  assert.match(
    Object.fromEntries(files)["field.css.ts"],
    /"\[data-disabled\] > &\[data-disabled\]": \{ opacity: 1 \}/,
    "a button in a disabled input fades once",
  );
});

/** Each style, with its rules by selector. */
const looks = files.flatMap(([file, source]) =>
  source.split(/^(?=(?:export )?const |globalStyle)/m).map((text) => ({
    name: `${file}: ${/const (\w+)/.exec(text)?.[1] ?? "globalStyle"}`,
    text,
    rules: [...text.matchAll(/"([^"\n]*(?:data-|aria-|:)[^"\n]*)": \{((?:[^{}]|\{[^{}]*\})*)\}/g)].map(([, on, style]) => ({ on, style })),
  })),
);
const picked = /data-selected|aria-current|aria-sort|data-picked/;
/** Pressing an input puts the cursor in it, or opens its list. */
const withoutPress = ["field.css.ts: fieldInput", "layout.css.ts: otpBox"];

test("what reacts to the pointer has every step, picked or not", () => {
  let count = 0;
  for (const { name, rules } of looks) {
    const has = (...states) => rules.some(({ on }) => states.every((s) => (s instanceof RegExp ? s.test(on) : on.includes(s))));
    if (!has("data-hovered") || withoutPress.includes(name)) continue;
    count++;
    assert.ok(has(/data-pressed|data-dragging/), `${name} is hovered, but never pressed`);
    if (!rules.some(({ on, style }) => picked.test(on) && !on.includes("readonly") && /\b(backgroundColor|color):/.test(style))) continue;
    assert.ok(has(picked, "data-hovered"), `${name} stays the same when it is picked and hovered`);
    assert.ok(has(picked, "data-pressed"), `${name} stays the same when it is picked and pressed`);
  }
  assert.ok(count >= 14, `only ${count} found`);
});

test("an error stays red under the pointer and with the focus ring", () => {
  let count = 0;
  for (const { name, rules, text } of looks) {
    const red = (part, token) => rules.some(({ on, style }) => on.includes("data-invalid") && part.test(on) && style.includes(token));
    if (!red(/./, "borderColor: border.danger") || !/focus/.test(text)) continue;
    count++;
    assert.ok(red(/focus/, "outlineColor: border.danger"), `${name}: the ring isn't red with an error`);
  }
  assert.ok(count >= 4, `only ${count} found`);
});

test("a state wins by its place: hovered, pressed, then disabled", () => {
  for (const { name, rules } of looks) {
    const at = (on) => rules.findIndex((rule) => rule.on === `&[data-${on}]`);
    for (const [first, then] of [
      ["hovered", "pressed"],
      ["pressed", "disabled"],
      ["hovered", "disabled"],
      ["hovered", "selected"],
      ["pressed", "selected"],
    ])
      if (at(first) >= 0 && at(then) >= 0) assert.ok(at(first) < at(then), `${name}: ${then} goes after ${first}`);
  }
});

test("each state takes a token with its own name", () => {
  const tokens = (style) => [...style.matchAll(/\b(?:backgroundColor|color): (?:vars\.)?((?:bg|fg)\.\w+)/g)].map(([, token]) => token);
  for (const { name, rules } of looks)
    for (const { on, style } of rules)
      for (const token of tokens(style)) {
        // The pointer moves the focus in a menu, and an item with an open submenu stays as it was.
        const isHovered = /data-hovered|data-focused|data-open/.test(on),
          isPressed = /data-pressed|data-dragging|:active/.test(on);
        if (/Hovered$/.test(token)) assert.ok((isHovered && !isPressed) || /:hover/.test(on), `${name}: ${on} takes ${token}`);
        if (/Pressed$/.test(token)) assert.ok(isPressed, `${name}: ${on} takes ${token}`);
      }
});

test(":hover is only for what can hover", () => {
  // The state props of `Box` are a list, in which each one that is hovered says so.
  const states = looks.filter(({ name }) => name.startsWith("states.css.ts"));
  const hovered = states.flatMap(({ text }) => [...text.matchAll(/^ +_\w*hover: .+/gim)].map(([line]) => line));
  assert.equal(hovered.length, 3);
  for (const line of hovered) assert.match(line, /media: canHover/);
  for (const { name, text } of looks.filter((look) => !states.includes(look)))
    for (const { index } of text.matchAll(/:hover/g)) {
      const before = text.slice(0, index);
      assert.ok(
        /"\(hover$/.test(before) || before.lastIndexOf('"(hover: hover)"') > before.lastIndexOf("selectors: {", before.lastIndexOf("selectors: {") - 1),
        `${name}: put :hover in @media (hover: hover), or it stays after a tap`,
      );
    }
});

test("what stands over the page takes a zIndex by name, and the parts of one component stay below all of them", () => {
  const { sticky, header, dialog, toast } = Object.fromEntries(Object.entries(tokens.zIndex).map(([name, value]) => [name, Number(value)]));
  assert.ok(sticky < header && header < dialog && dialog < toast);
  each("zIndex", (v, where) => assert.ok(/^vars\.zIndex\.\w+$/.test(v) || Number(v) < sticky, where));
});

test("motion comes from tokens, is short and starts fast", () => {
  const used = new Set();
  const layered = readFileSync(new URL("layered.ts", styles), "utf8");
  for (const [, value] of [layered, ...files.map(([, source]) => source)].flatMap((source) => [...source.matchAll(/\btransition: ([^\n]+)/g)])) {
    if (value.startsWith('"none"')) continue;
    const [, change] = /^eases\("(\w+)"(?:, "[a-z-]+")+\)/.exec(value) ?? [];
    assert.ok(change, `transition: ${value} should use eases`);
    used.add(change);
  }
  assert.deepEqual([...used].sort(), Object.keys(tokens.duration).sort());
  for (const time of Object.values(tokens.duration)) assert.ok(parseFloat(time) >= 100 && parseFloat(time) <= 150, time);
  const [, y1, , y2] = tokens.easing.standard.match(/[\d.]+/g).map(Number);
  assert.ok(y1 <= y2, tokens.easing.standard);
});

test("every component has a folder with its code, metadata, stories and tests, which the checks on screen look at", () => {
  const { components } = JSON.parse(readFileSync(new URL("packages/react/docs/data.json", root)));
  const src = new URL("packages/react/src/", root);
  const folders = readdirSync(src, { withFileTypes: true }).filter((entry) => entry.isDirectory());
  assert.deepEqual(folders.map((folder) => folder.name).sort(), components.map(({ name }) => name).sort());
  for (const { name } of components) {
    const files = readdirSync(new URL(name, src));
    assert.ok(
      files.some((file) => file === `${name}.tsx` || file === `${name}.ts`),
      `${name} needs a file of its own`,
    );
    for (const end of ["metadata.ts", "stories.tsx", "doc.stories.tsx", "test.tsx"])
      assert.ok(files.includes(`${name}.${end}`), `${name} needs ${name}/${name}.${end}`);
  }
});

test("everything that opens uses the one gap", () => {
  const dir = new URL("packages/react/src/", root);
  let count = 0;
  for (const file of readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".tsx") && !/[\\/]examples[\\/]|\.(stories|test)\.tsx$/.test(f))) {
    for (const [tag] of readFileSync(new URL(file.replaceAll("\\", "/"), dir), "utf8").matchAll(/<(?:Aria)?(?:Popover|Tooltip)\s[\s\S]*?[^=]>$/gm)) {
      if (!tag.includes("className")) continue;
      count++;
      // A submenu stays against its menu.
      assert.match(tag, /offset=\{popupGap( \+ edge)?\}|offset=\{2\}\s+crossOffset=\{-edge\}/, file);
    }
  }
  assert.ok(count >= 11, `only ${count} found`);
});
