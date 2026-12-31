import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import type { Data } from "../packages/mcp/src/types";
import { expectAccessible } from "./helpers";

/** The docs pages in Storybook, which are the only documentation. */
const { components } = JSON.parse(readFileSync("packages/react/docs/data.json", "utf8")) as Data;
const entries = Object.values(JSON.parse(readFileSync("apps/storybook/dist/index.json", "utf8")).entries) as {
  id: string;
  title: string;
  name: string;
  type: string;
  tags: string[];
}[];
const ids = new Set(entries.map((e) => e.id));
const pages = entries.filter((e) => e.type === "docs");

const show = async (page: Page, id: string, theme = "light") => {
  await page.goto(`/iframe.html?viewMode=docs&id=${id}&globals=theme:${theme};a11y.manual:!true`);
  await expect(page.locator(".page h1").first()).toBeVisible();
  await expect(page.locator(".toc-list-item").first()).toBeAttached();
};
const sections = (page: Page) => page.locator(".page h2:not(.docs-story *)").allTextContents();

test("every component has a docs page", () => {
  for (const c of components) expect(pages.map((p) => p.title)).toContain(`${c.group}/${c.name}`);
});

const parts = 20;
for (const theme of ["light", "dark"])
  for (let part = 0; part < parts; part++)
    test(`docs pages are complete and accessible in ${theme} mode (${part + 1} of ${parts})`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.emulateMedia({ colorScheme: theme === "light" ? "dark" : "light", reducedMotion: "reduce" });
      for (const { id, title } of pages.filter((_, i) => i % parts === part))
        await test.step(title, async () => {
          await show(page, id, theme);
          const component = components.find((c) => title === `${c.group}/${c.name}`);
          const shown = await sections(page);
          if (component) {
            const m = component.metadata;
            const examples = Object.values(m.examples).flatMap((all) => Object.values(all));
            // A header for each group, and the examples under it.
            expect(await page.locator(".page h3:not(.docs-story *)").allTextContents()).toEqual(expect.arrayContaining(Object.keys(m.examples)));
            for (const name of ["When to use it", "When to use something else", "What to avoid", "Accessibility", "Props", "Usage"])
              expect(shown).toContain(name);
            for (const e of examples) await expect(page.locator(".page")).toContainText(e.when.replaceAll("`", ""));
            await expect(page.locator(".page :is(h3, h4) ~ .preview")).toHaveCount(examples.length);
            for (const [other, why] of Object.entries(m.composition.never ?? {}))
              await expect(page.getByRole("row", { name: new RegExp(`^${other}`, "i") }).filter({ hasText: why.replaceAll("`", "") })).toBeVisible();
            if (m.accessibility.pattern) await expect(page.locator(`.page a[href$="/patterns/${m.accessibility.pattern}/"]`)).toHaveCount(1);
            if (m.composition?.anatomy) expect(shown).toContain("Parts, as a last resort");
            for (const text of [m.usage.antiPatterns[0]!.scenario, m.usage.useCases[0]!.slice(1)])
              await expect(page.locator(".page")).toContainText(text.replaceAll("`", ""));
          }
          // The code under each example can be pasted into an app.
          if (component && theme === "light")
            for (const preview of await page.locator(".page .preview").all()) {
              await preview.locator(".docblock-code-toggle").click();
              const code = preview.locator("pre").last();
              await expect(code).toContainText(/<[A-Z]|toast\(/);
              await expect(code).not.toContainText(/render: |<Component|<Unknown|\[object|function \w+\(\)\{\}/);
            }
          // The contents list has each section once, and each leads somewhere.
          const contents = await page
            .locator(".toc-list-item > a")
            .evaluateAll((links) => links.map((a) => [a.textContent!, a.getAttribute("href")!.slice(1)]));
          expect(contents.map(([text]) => text)).toEqual(expect.arrayContaining(shown));
          for (const [, target] of contents) await expect(page.locator(`[id="${target}"]`)).toHaveCount(1);
          // Links to other pages here lead to one that exists.
          const links = await page
            .locator('.page a[href*="?path="]')
            .evaluateAll((all) => all.map((a) => /\/(?:docs|story)\/(.+)/.exec(a.getAttribute("href")!)![1]!));
          for (const link of links) expect(ids, `link on ${title}`).toContain(link);
          // Nothing is wider than the page.
          expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${title} scrolls sideways`).toBeLessThanOrEqual(0);
          // The page's own headings never skip a level. Those inside a story don't count.
          const levels = await page.locator(".page :is(h1, h2, h3, h4):not(.docs-story *)").evaluateAll((all) => all.map((h) => Number(h.tagName[1])));
          expect(
            levels.filter((level, i) => level > (levels[i - 1] ?? 0) + 1),
            "skipped heading levels",
          ).toEqual([]);
          // Stories are checked by themselves in storybook.spec.ts. Here it is about the page around them.
          await expectAccessible(page, ["landmark-one-main", "region", "heading-order"], [".docs-story", ".sbdocs-preview-actions"]);
        });
    });

test("the sidebar has the Playground of each component and a story for each group, or for each example that has to be alone", () => {
  const stories = entries.filter((e) => e.type === "story" && components.some((c) => e.title === `${c.group}/${c.name}`));
  const title = (c: (typeof components)[number]) => `${c.group}/${c.name}`;
  const shown = stories
    .filter((e) => e.tags.includes("dev"))
    .map((e) => `${e.title}/${e.name}`)
    .sort();
  // A page may have only one of these, so their examples can't be shown together.
  const alone = (c: (typeof components)[number]) => stories.filter((e) => e.title === title(c) && e.tags.includes("alone")).map((e) => e.name);
  const expected = components.flatMap((c) => {
    const examples = alone(c);
    if (examples.length) expect(examples, title(c)).toHaveLength(Object.values(c.metadata.examples).flatMap((all) => Object.keys(all)).length);
    return ["Playground", ...(examples.length ? examples : Object.keys(c.metadata.examples))].map((name) => `${title(c)}/${name}`);
  });
  expect(shown).toEqual(expected.sort());
  expect(stories.length).toBeGreaterThan(300);
});

test("the contents list and links work, without loading Storybook again", async ({ page }) => {
  test.setTimeout(40_000);
  await page.goto("/?path=/docs/inputs-button--docs");
  const docs = page.frameLocator("#storybook-preview-iframe");
  await docs.getByRole("link", { name: "Accessibility", exact: true }).click();
  await expect(docs.getByRole("heading", { name: "Accessibility", exact: true })).toBeInViewport();
  await page.evaluate(() => Object.assign(window, { stayed: true }));
  await docs
    .getByRole("row", { name: /Going to another page/ })
    .getByRole("link")
    .click();
  await expect(docs.getByRole("heading", { level: 1, name: "Link" })).toBeVisible();
  expect(page.url()).toContain("text-link--docs");
  expect(await page.evaluate(() => (window as unknown as { stayed?: boolean }).stayed)).toBe(true);
  // The toolbar's theme reaches the page around the stories too.
  await docs.getByRole("link", { name: "Try every prop in the Playground" }).click();
  await expect(page).toHaveURL(/story\/text-link--playground/);
});

test("the overview finds a component for a need", async ({ page }) => {
  await show(page, "getting-started-components--docs");
  await page.getByRole("searchbox").fill("pick several tags");
  await expect(page.locator('.page [data-slot="card"] a').first()).toHaveText("MultiSelect");
  await page.getByRole("searchbox").fill("hologram");
  await expect(page.getByText("No component does that")).toBeVisible();
});

test("a docs page fits on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  for (const id of ["inputs-select--docs", "foundations-color--docs", "getting-started-components--docs"]) {
    await page.goto(`/iframe.html?viewMode=docs&id=${id}`);
    await expect(page.locator(".page h1").first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), id).toBeLessThanOrEqual(0);
  }
});

test("the metadata names stories that exist", () => {
  const ids = new Set(entries.filter((e) => e.type === "story").map((e) => e.id));
  const named = components.flatMap((c) => {
    const file = c.name.replace(/(?<=[a-z0-9])(?=[A-Z])/g, "-").toLowerCase();
    const { examples } = JSON.parse(readFileSync(`packages/react/docs/metadata/${file}.json`, "utf8")) as {
      examples: Record<string, Record<string, { story: string }>>;
    };
    return Object.values(examples).flatMap((all) => Object.values(all).map((e) => e.story));
  });
  expect(named.length).toBeGreaterThan(200);
  expect(named.filter((id) => !ids.has(id))).toEqual([]);
});

test("text inside other parts of a page of a page has its own rhythm, not the browser's", async ({ page }) => {
  await show(page, "governance-decisions--docs");
  const inner = page.locator(".page section .prose").first();
  const top = (selector: string) =>
    inner
      .locator(selector)
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).marginTop));
  expect(await top(":scope > p")).toBe(0);
  expect(await top(":scope > ul")).toBe(16);
  expect(await top(":scope > ul > li + li")).toBe(8);
  // The first section stands as far from the introduction as the sections from each other.
  expect(
    await page
      .locator('.page article > [data-slot="stack"]')
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).marginTop)),
  ).toBe(32);
});
