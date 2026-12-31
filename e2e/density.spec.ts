import { expect, test, type Page } from "@playwright/test";
import { color, expectAccessible } from "./helpers";

const show = (page: Page, id: string, density = "normal") =>
  page.goto(`/iframe.html?viewMode=story&id=${id}&globals=theme:light;density:${density};a11y.manual:!true`);
const densities = ["compact", "normal", "comfortable"] as const;
const height = async (page: Page, slot: string) => (await page.locator(`[data-slot="${slot}"]`).first().boundingBox())!.height;

test.use({ reducedMotion: "reduce" });

/** Where to find each component, what to press first, and what has to grow. */
const components: [id: string, slot: string, press?: string][] = [
  ["inputs-button--primary", "button"],
  ["inputs-field--default", "field-input"],
  ["inputs-field--text-area", "field-text-area"],
  ["inputs-select--starting-value", "select-input"],
  ["inputs-select--starting-value", "select-option", "Role"],
  ["inputs-checkbox--consent", "checkbox"],
  ["inputs-radiogroup--descriptions", "radio-group"],
  ["navigation-menu--actions", "menu-item", "Actions"],
  ["data-display-table--with-actions", "table-row"],
  ["feedback-alert--all-tones", "alert"],
  ["surfaces-dialog--with-form", "dialog", "Rename project"],
  ["layout-card--column", "card"],
  ["layout-stack--pushed-apart", "stack"],
  ["layout-grid--per-screen", "grid"],
];
for (const [id, slot, press] of components)
  test(`${slot} grows from compact to comfortable`, async ({ page }) => {
    const heights: number[] = [];
    for (const density of densities) {
      await show(page, id, density);
      if (press) await page.getByRole("button", { name: press }).first().click();
      heights.push(await height(page, slot));
    }
    expect(heights[1], `${heights}`).toBeGreaterThan(heights[0]!);
    expect(heights[2], `${heights}`).toBeGreaterThan(heights[1]!);
  });

test("a badge gets wider with the density, but never so high that it doesn't fit in a line of text", async ({ page }) => {
  const sizes: { width: number; height: number }[] = [];
  for (const density of densities) {
    await show(page, "data-display-badge--all-tones", density);
    sizes.push((await page.locator('[data-slot="badge"]').first().boundingBox())!);
  }
  const [compact, normal, comfortable] = sizes;
  expect(normal!.width).toBeGreaterThan(compact!.width);
  expect(comfortable!.width).toBeGreaterThan(normal!.width);
  expect(sizes.map(({ height }) => height)).toEqual([24, 24, 28]);
});

test("sections side by side, and what opens from them, keep their own density", async ({ page }) => {
  await show(page, "utilities-provider--densities", "compact");
  const found: Record<string, string[]> = {};
  for (const density of densities) {
    const box = page.getByRole("button", { name: `Size (${density})` });
    await box.click();
    const option = await page.getByRole("option", { name: "Small" }).evaluate((el) => getComputedStyle(el).minHeight);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: `Open ${density} menu` }).click();
    const item = await page.getByRole("menuitem", { name: "Copy" }).evaluate((el) => getComputedStyle(el).minHeight);
    await page.keyboard.press("Escape");
    found[density] = [await box.evaluate((el) => getComputedStyle(el).minHeight), option, item];
  }
  expect(found).toEqual({ compact: ["40px", "36px", "36px"], normal: ["44px", "40px", "40px"], comfortable: ["52px", "48px", "48px"] });
});

test("a dark section keeps the density around it, and a density section the mode", async ({ page }) => {
  await show(page, "utilities-provider--dark-inside-comfortable", "compact");
  await expect(page.locator('[data-slot="card"]')).toHaveCSS("padding-top", "40px");
  await expect(page.locator('[data-slot="card"]')).toHaveCSS("background-color", color("bg/default", "dark"));
  await page.getByRole("button", { name: "Open comfortable menu" }).click();
  const popup = page.locator('[data-slot="menu-popup"]');
  await expect(popup.getByRole("menuitem").first()).toHaveCSS("min-height", "48px");
  await expect(popup).toHaveAttribute("data-theme", "dark");
});

test("the switches change density and theme, and are remembered", async ({ page }) => {
  await show(page, "utilities-provider--settings");
  const card = page.locator('[data-slot="card"]');
  await expect(card).toHaveCSS("padding-top", "32px");
  await page.getByText("Comfortable", { exact: true }).click();
  await page.getByText("Dark", { exact: true }).click();
  await expect(card).toHaveCSS("padding-top", "40px");
  await expect(card).toHaveCSS("background-color", color("bg/default", "dark"));
  await expectAccessible(page, ["landmark-one-main", "page-has-heading-one", "region"]);
  await page.reload();
  await expect(page.getByRole("radio", { name: "Comfortable" })).toBeChecked();
  await expect(card).toHaveCSS("padding-top", "40px");
});

test("comfortable still fits a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 340, height: 640 });
  for (const id of ["patterns--form", "patterns--list", "patterns--page", "layout-card--column", "layout-stack--article"]) {
    await show(page, id, "comfortable");
    await expect(page.locator("#storybook-root [data-slot]:not([hidden])").first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), id).toBeLessThanOrEqual(0);
  }
  await show(page, "patterns--form-in-dialog", "comfortable");
  await page.getByRole("button").first().click();
  const dialog = (await page.getByRole("dialog").boundingBox())!;
  expect(dialog.x).toBeGreaterThanOrEqual(0);
  expect(dialog.x + dialog.width).toBeLessThanOrEqual(340);
});
