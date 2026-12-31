// The parts of `pnpm bootstrap`. `pnpm test:template` runs all of it on a copy.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "vitest";
import { questions, renamed, renames, withoutTemplate } from "./bootstrap.mjs";

const pairs = renames({ name: "Acme Design", prefix: "acme", package: "@acme/ui" });

test("every form of the name becomes theirs", () => {
  for (const [from, to] of [
    ['import { Button } from "@parfait-ui/react";', 'import { Button } from "@acme/ui";'],
    ["@parfait-ui/react/tokens and @parfait-ui/tokens", "@acme/ui/tokens and @acme/tokens"],
    ["/^@parfait-ui\\/react$/ and /^@parfait-ui\\/tokens$/", "/^@acme\\/ui$/ and /^@acme\\/tokens$/"],
    ["parfait-ui-react-0.0.0.tgz", "acme-ui-0.0.0.tgz"],
    ["# Parfait UI, var(--parfait-bg-page), parfait/no-raw-colors, parfait-css", "# Acme Design, var(--acme-bg-page), acme/no-raw-colors, acme-css"],
    ['"name": "parfait-ui"', '"name": "acme-design"'],
    ['import { Parfait } from "./Parfait"', 'import { Acme } from "./Acme"'],
  ])
    assert.equal(renamed(from, pairs), to);
});

test("a name with ours in it isn't changed twice", () =>
  assert.equal(
    renamed("Parfait UI in @parfait-ui/react", renames({ name: "Parfait Bakery", prefix: "bakery", package: "@parfait-bakery/react" })),
    "Parfait Bakery in @parfait-bakery/react",
  ));

test("what only the template needs goes", () => {
  assert.equal(withoutTemplate("One\n\n{/* template */}\n## Setup\n\nText\n\n{/* /template */}\n## Two\n"), "One\n\n## Two\n");
  assert.equal(withoutTemplate("<!-- template -->\nA\n<!-- /template -->\nB\n<!-- template -->\nC\n<!-- /template -->\nD\n"), "B\nD\n");
});

test("answers that would break something get a reason", async () => {
  const wrong = async (key, answers) => {
    for (const answer of answers) assert.ok(await questions[key].wrong(answer), `${key}: ${answer}`);
  };
  await wrong("name", ["", 'Acme "UI"', "<b>"]);
  await wrong("prefix", ["", "a", "Acme", "my-app", "2go", "new", "data", "averyveryverylongone"]);
  await wrong("package", ["acme", "@acme", "acme/react", "@Acme/react", "@acme/tokens"]);
  await wrong("color", ["", "blue", "#12345", "no-such-guide.json"]);
  await wrong("buttons", ["", "black", "red"]);
  await wrong("site", ["", "maybe"]);
  for (const [key, answer] of Object.entries({ name: "Acme & Co. UI", prefix: "acme", package: "@acme-co/design", color: "0a7cff", site: "N" }))
    assert.ok(!(await questions[key].wrong(answer)), key);
  // Asked only when the main button would look like the one that deletes.
  for (const [color, isAsked] of [
    ["#0a7cff", false],
    ["#e2231a", true],
    ["ffcc00", true],
  ])
    assert.equal(await questions.buttons.when({ color }), isAsked, color);
  const guess = { name: "Blue Bottle UI" };
  guess.prefix = questions.prefix.guess(guess);
  assert.deepEqual([guess.prefix, questions.package.guess(guess)], ["blue", "@blue/react"]);
});

test("a name in any letters gives names that work", () => {
  for (const [name, prefix, project] of [
    ["Crème & Co", "creme", "creme-co"],
    ["Ørsted Größe", "orsted", "orsted-grosse"],
    ["International Systems", "internationa", "international-systems"],
    ["3M New Look", "look", "3m-new-look"],
    ["X", "acme", "x"],
    ["Сбер", "acme", "acme"],
    ["日本", "acme", "acme"],
  ]) {
    assert.equal(questions.prefix.guess({ name }), prefix, name);
    assert.equal(renamed("parfait-ui", renames({ name, prefix, package: `@${prefix}/react` })), project, name);
  }
});

test("every package has the license, and those that apps install bring its text", () => {
  const read = (file) => readFileSync(new URL(`../../${file}`, import.meta.url), "utf8"),
    text = read("LICENSE");
  assert.equal(JSON.parse(read("package.json")).license, "MIT");
  for (const name of readdirSync(new URL("../../packages", import.meta.url)))
    assert.equal(JSON.parse(read(`packages/${name}/package.json`)).license, "MIT", name);
  for (const name of ["react", "icons", "mcp", "lint"]) {
    assert.equal(read(`packages/${name}/LICENSE`), text, name);
    assert.ok(JSON.parse(read(`packages/${name}/package.json`)).files.includes("LICENSE"), name);
  }
});
