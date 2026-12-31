import { existsSync, readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { color, expectAccessible } from "./helpers";

// a11y.manual stops Storybook running its own accessibility check, which would clash with ours.
const show = (page: Page, id: string, theme: string, density = "normal") =>
  page.goto(`/iframe.html?viewMode=story&id=${id}&globals=theme:${theme};density:${density};a11y.manual:!true`);

const parts = 24; // Run side by side, to be quick. Small enough to finish well within the time limit on a busy computer.
for (const [theme, density] of [
  ["light", "normal"],
  ["dark", "normal"],
  ["light", "comfortable"],
  ["dark", "compact"],
] as const)
  for (let part = 0; part < parts; part++) {
    // Reads the list from Storybook itself, so new stories are covered automatically.
    test(`every story renders and is accessible in ${theme} mode, ${density} (${part + 1} of ${parts})`, async ({ page, request }) => {
      test.setTimeout(45_000);
      // The opposite system setting, to prove the switch is what decides.
      await page.emulateMedia({ colorScheme: theme === "light" ? "dark" : "light", reducedMotion: "reduce" });
      const { entries } = await (await request.get("/index.json")).json();
      const stories = (Object.values(entries) as { id: string; type: string; tags: string[] }[])
        .filter((e) => e.type === "story" && !e.tags.includes("steps"))
        .filter((_, i) => i % parts === part);
      expect(stories.length).toBeGreaterThan(5);
      for (const { id } of stories) {
        await test.step(id, async () => {
          await show(page, id, theme, density);
          await expect(page.locator("#storybook-root [data-slot]:not([hidden])").first()).toBeVisible();
          await expect(page.locator("html")).toHaveCSS("color-scheme", theme);
          // These judge a whole web page, not one component shown by itself.
          const wholePage = ["landmark-one-main", "page-has-heading-one", "region"];
          await expectAccessible(page, wholePage);
        });
      }
    });
  }

test("dialog stories open", async ({ page }) => {
  await show(page, "surfaces-dialog--with-form", "dark");
  await page.getByRole("button", { name: "Rename project" }).click();
  await expect(page.getByRole("dialog", { name: "Rename project" })).toBeVisible();
  await expect(page.locator('[data-slot="dialog-panel"]')).toHaveCSS("background-color", color("bg/default", "dark"));
});

test("the sidebar starts with the guides in the order to read them, then goes from A to Z, with each docs page and Playground first", () => {
  const entries = Object.values(JSON.parse(readFileSync("apps/storybook/dist/index.json", "utf8")).entries).filter(
    (e) => !(e as { tags: string[] }).tags.includes("steps"),
  ) as { title: string; name: string }[];
  const sorted = (list: string[]) => [...list].sort((a, b) => a.localeCompare(b));
  const titles = [...new Set(entries.map((e) => e.title))];
  const order = {
    "Getting started": ["Introduction", "Make it yours", "Installation", "Components", "Design with the system", "For AI agents"]
      // That page says to delete it once all in it is done.
      .filter((t) => t !== "Make it yours" || existsSync("apps/storybook/guides/getting-started/MakeItYours.mdx")),
    // What the others build on, then the rest from A to Z.
    Foundations: ["Principles", "Strict or open", "Accessibility", "Architecture", "Tokens"],
    Governance: ["How it is run", "Decisions", "Support", "Contributing", "Work on the system", "Figma", "Releases", "Adoption"],
    "Product patterns": ["Your own tokens", "Share between products"],
  };
  const guides = Object.entries(order).flatMap(([group, first]) => {
    const named = first.map((t) => `${group}/${t}`);
    return [...named, ...sorted(titles.filter((t) => t.startsWith(`${group}/`) && !named.includes(t)))];
  });
  expect(titles).toEqual([...guides, ...sorted(titles.filter((t) => !guides.includes(t)))]);
  for (const title of titles.filter((t) => !guides.includes(t))) {
    const [first, ...names] = entries.filter((e) => e.title === title).map((e) => e.name);
    if (!/^(Patterns|Foundations)/.test(title)) expect(names.shift(), title).toBe("Playground");
    expect(first, title).toBe("Docs");
    expect(names, title).toEqual(sorted(names));
  }
});
