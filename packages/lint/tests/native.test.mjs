// Every control HTML has must have a component, or a reason not to.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { native } from "../dist/index.js";

const root = new URL("../../../", import.meta.url);
const names = new Set(JSON.parse(readFileSync(new URL("packages/react/docs/data.json", root))).components.flatMap((c) => c.parts.map((p) => p.name)));
// From the HTML standard: the interactive and form elements, and the ones with a look of their own.
const elements =
  "a button datalist details dialog fieldset form h1 h2 h3 h4 h5 h6 hr img label legend meter optgroup option output progress select summary table textarea".split(
    " ",
  );
const inputs =
  "button checkbox color date datetime-local email file hidden image month number password radio range reset search submit tel text time url week".split(" ");

test("no native control is missing", () => {
  for (const name of elements) assert.ok(native.elements[name] ?? native.allowed[name], `<${name}> has no component`);
  for (const type of inputs) assert.ok(native.inputs[type] ?? native.allowed[`input type=${type}`], `<input type="${type}"> has no component`);
});

test("every component named as a replacement exists", () => {
  for (const text of [...Object.values(native.elements), ...Object.values(native.inputs)])
    for (const [name] of text.matchAll(/\b[A-Z][A-Za-z]+(\.[A-Z][A-Za-z]+)?/g)) assert.ok(names.has(name), `${name} in "${text}" doesn't exist`);
});
