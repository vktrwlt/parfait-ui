// The guide pages lead to each other. A page that moves or gets another title breaks those links, and Storybook doesn't say so.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "vitest";

const folder = "apps/storybook/guides/",
  read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n");
const idOf = (text) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, "-")
    .replace(/^-|-$/g, "");
const guides = readdirSync(folder, { recursive: true })
  .filter((file) => file.endsWith(".mdx"))
  .map((name) => {
    const file = name.replaceAll("\\", "/");
    const text = read(folder + file),
      [, story] = /<Meta of=\{(\w+)\}/.exec(text) ?? [];
    const from = story && read(join(folder, dirname(file), `${new RegExp(`import \\* as ${story} from "(.+)";`).exec(text)[1]}.tsx`));
    return { file, text, title: /<Meta title="(.+?)"/.exec(text)?.[1] ?? /title: "(.+?)"/.exec(from)[1] };
  });
const groups = JSON.parse(read("packages/react/groups.json"));
const pages = new Set(
  [...guides.map(({ title }) => title), "Patterns", ...Object.entries(groups).flatMap(([group, names]) => names.map((name) => `${group}/${name}`))].map(idOf),
);

test("every link in a guide leads to a page that is there", () => {
  let count = 0;
  for (const { file, text } of guides) {
    for (const [, id] of text.matchAll(/\?path=\/docs\/([\w-]+?)--docs/g)) {
      assert.ok(pages.has(id), `${file} leads to ${id}, which is no page`);
      count++;
    }
    const headings = new Set([...text.matchAll(/^#{2,} (.+)$/gm)].map(([, heading]) => idOf(heading)));
    for (const [, id] of text.matchAll(/\]\(#([\w-]+)\)/g)) assert.ok(headings.has(id), `${file} leads to #${id}, and has no such heading`);
  }
  assert.ok(count > 50);
});

test("the pages that CLAUDE.md names by group are there", () => {
  for (const [, title] of read("CLAUDE.md").matchAll(/"((?:Getting started|Foundations|Product patterns|Governance)\/[^"]+)"/g))
    assert.ok(pages.has(idOf(title)), title);
});

test("every guide is in the folder of its group", () => {
  for (const { file, title } of guides) assert.equal(dirname(file), idOf(title.split("/")[0]), file);
});

test("every guide has a place of its own in the sidebar", () => {
  const order = read("apps/storybook/.storybook/main.ts");
  for (const { title } of guides)
    if (/^(Getting started|Product patterns|Governance)\//.test(title))
      assert.ok(order.includes(`"${title.split("/")[1]}"`), `${title} is not in the order of main.ts`);
});

test("the forms for an issue ask what the guides ask", () => {
  for (const [form, guide] of [
    ["problem", "Support"],
    ["proposal", "Contributing"],
  ]) {
    const [, asked] = /^```md\n([\s\S]*?)\n```$/m.exec(read(`${folder}governance/${guide}.mdx`));
    assert.ok(read(`.github/ISSUE_TEMPLATE/${form}.md`).includes(asked), form);
  }
});

test("every time we promise is in sla.json, and only there", () => {
  const sla = JSON.parse(read("apps/storybook/sla.json")),
    times = new Map(),
    days = { "working day": 1.4, day: 1, week: 7, month: 30, year: 365 };
  (function walk(all, path) {
    for (const [key, value] of Object.entries(all)) typeof value === "string" ? times.set(`${path}.${key}`, value) : walk(value, `${path}.${key}`);
  })(sla, "sla");
  const long = (path) => {
    const [, count, unit, s] = /^(\d+) (working day|day|week|month|year)(s?)$/.exec(times.get(path)) ?? [];
    assert.ok(unit && (count === "1") === !s, `${path}: "${times.get(path)}" is not a time such as "1 working day" or "6 months"`);
    return count * days[unit];
  };
  const said = new Set();
  for (const { file, text } of guides) {
    for (const [, path] of text.matchAll(/\{(sla\.[\w.]+)\}/g)) {
      assert.ok(times.has(path), `${file} asks for ${path}, which is not in sla.json`);
      said.add(path);
    }
    assert.doesNotMatch(
      text,
      /\b(\d+|two|three|four|five|six|eight|ten) (working (hour|day)s?|days?|weeks|months) (before|ahead|as experimental|it moves|have passed)\b|\| \d+ (working )?(hour|day|week|month)s? \|/i,
      `${file} has a time that belongs in sla.json`,
    );
  }
  for (const path of times.keys()) {
    long(path);
    assert.ok(said.has(path), `No page says ${path}`);
  }
  // What is worse gets its answer sooner, and a release candidate comes after the notice.
  assert.ok(
    long("sla.support.stopsPeople.firstAnswer") <= long("sla.support.inTheWay.firstAnswer") &&
      long("sla.support.inTheWay.firstAnswer") <= long("sla.support.small.firstAnswer"),
  );
  assert.ok(long("sla.majors.releaseCandidate") < long("sla.majors.notice"));
});
