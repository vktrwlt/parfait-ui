import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "vitest";

const groups = JSON.parse(readFileSync("packages/react/groups.json", "utf8"));
const sorted = (list) => [...list].sort((a, b) => a.localeCompare(b));

test("groups and the components in them go from A to Z, each component once", () => {
  assert.deepEqual(Object.keys(groups), sorted(Object.keys(groups)));
  for (const list of Object.values(groups)) assert.deepEqual(list, sorted(list));
  const all = Object.values(groups).flat();
  assert.equal(new Set(all).size, all.length);
});

test("Storybook shows every component in its group", () => {
  const dir = "packages/react/src/";
  const titles = readdirSync(dir, { recursive: true })
    .filter((f) => f.endsWith(".stories.tsx") && !f.endsWith(".steps.stories.tsx"))
    .map((f) => /title: "([^"]+)"/.exec(readFileSync(dir + f, "utf8"))[1]);
  // Two files each, with the same title: one for the sidebar, and one for its docs page.
  assert.deepEqual(sorted(titles), sorted(Object.entries(groups).flatMap(([g, list]) => list.flatMap((c) => [`${g}/${c}`, `${g}/${c}`]))));
});
