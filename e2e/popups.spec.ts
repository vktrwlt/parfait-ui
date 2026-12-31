import { expect, test, type Page } from "@playwright/test";
import { storyId } from "./stories";

/** Everything that opens stands 8px from what people see it open from, at every density. */
test.use({ reducedMotion: "reduce" });

const press = (page: Page) => page.locator("#storybook-root button").first().click();
const popups: Record<string, { from: string; popup: string; open?: (page: Page) => Promise<void>; story?: string }> = {
  ComboBox: { from: '[data-slot="combo-box-input"]', popup: '[data-slot="combo-box-popup"]' },
  DatePicker: { from: '[data-slot="date-picker-input"]', popup: '[data-slot="date-picker-popup"]' },
  Select: { from: '[data-slot="select-input"]', popup: '[data-slot="select-popup"]' },
  MultiSelect: { from: '[data-slot="multi-select-input"]', popup: '[data-slot="multi-select-popup"]' },
  Menu: { from: "#storybook-root button", popup: '[data-slot="menu-popup"]' },
  Menubar: { from: '[data-slot="menubar"]', popup: '[data-slot="menu-popup"]' },
  NavigationMenu: {
    from: '[data-slot="navigation-menu-menu"]',
    popup: '[role="dialog"]',
    open: (page) => page.locator('[data-slot="navigation-menu-menu"]').first().click(),
  },
  Popover: { from: "#storybook-root button", popup: '[data-slot="popover-popup"]' },
  Tooltip: { from: "#storybook-root button", popup: '[data-slot="tooltip"]', open: (page) => page.keyboard.press("Tab") },
  HoverCard: { from: "#storybook-root :is(a, button)", popup: '[data-slot="hover-card"]', open: (page) => page.keyboard.press("Tab") },
};

/** The empty space between two boxes, on whichever side it opened. */
const gap = (page: Page, from: string, popup: string) =>
  page.evaluate(
    ([a, b]) => {
      const [x, y] = [a!, b!].map((s) => {
        const el = document.querySelector(s)!;
        return (el.closest('[role="dialog"], [data-slot$="popup"]') && s.includes("dialog") ? el.parentElement! : el).getBoundingClientRect();
      });
      return Math.round(Math.max(y!.top - x!.bottom, x!.top - y!.bottom, y!.left - x!.right, x!.left - y!.right) * 10) / 10;
    },
    [from, popup],
  );

for (const density of ["compact", "normal", "comfortable"])
  for (const [name, { from, popup, open = press }] of Object.entries(popups))
    test(`${name} opens 8px away (${density})`, async ({ page }) => {
      await page.setViewportSize({ width: 900, height: 900 });
      await page.goto(`/iframe.html?viewMode=story&id=${storyId(`${name.toLowerCase()}--playground`)}&globals=theme:dark;density:${density};a11y.manual:!true`);
      await expect(page.locator(from).first()).toBeVisible();
      if (!(await page.locator(popup).count())) await open(page);
      await expect(page.locator(popup).first()).toBeVisible();
      // Text can sit on half a pixel.
      await expect.poll(async () => Math.abs((await gap(page, from, popup)) - 8)).toBeLessThanOrEqual(0.5);
      if (process.env.PHOTOS) await page.screenshot({ path: `${process.env.PHOTOS}/${name}-${density}.png` });
    });

for (const density of ["compact", "normal", "comfortable"])
  test(`a submenu lines up with the item that opens it (${density})`, async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 1300 });
    await page.goto(`/iframe.html?viewMode=story&id=${storyId("menu--groups")}&globals=theme:light;density:${density};a11y.manual:!true`);
    await page.getByRole("button", { name: "View" }).click();
    await page.getByRole("menuitem", { name: "Share" }).focus();
    await page.keyboard.press("ArrowRight");
    if (process.env.PHOTOS) await page.screenshot({ path: `${process.env.PHOTOS}/Submenu-${density}.png` });
    const top = async (name: string) => (await page.getByRole("menuitem", { name }).boundingBox())!.y;
    await expect.poll(async () => Math.abs((await top("Copy link")) - (await top("Share")))).toBeLessThan(0.6);
  });

test("a right-click menu opens at the pointer", async ({ page }) => {
  await page.goto(`/iframe.html?viewMode=story&id=${storyId("contextmenu--on-a-card")}&globals=a11y.manual:!true`);
  const box = (await page.locator('[data-slot="card"]').boundingBox())!;
  await page.mouse.click(box.x + 20, box.y + 20, { button: "right" });
  await expect.poll(async () => Math.abs((await page.locator('[data-slot="menu-popup"]').boundingBox())!.y - box.y - 20)).toBeLessThan(2);
});
