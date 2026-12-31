import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { storyId } from "./stories";

type Listed = { name: string; metadata: { accessibility: { pattern?: string } } };
const { components } = JSON.parse(readFileSync("packages/react/docs/data.json", "utf8")) as { components: Listed[] };

const press = (page: Page) => page.locator("#storybook-root button").first().click();
/** What each W3C pattern is recognized by, and how to get to it. */
const patterns: Record<string, { is: string; first?: (page: Page) => Promise<void> }> = {
  alert: { is: '[role="alert"], [role="status"]' },
  breadcrumb: { is: "nav[aria-label] [aria-current=page]" },
  button: { is: "button" },
  carousel: { is: '[aria-roledescription="carousel"]' },
  checkbox: { is: 'input[type="checkbox"]' },
  combobox: { is: '[role="combobox"][aria-controls], [aria-autocomplete="list"]' },
  "dialog-modal": { is: '[role="dialog"], [role="alertdialog"]', first: press },
  disclosure: { is: "button[aria-expanded]" },
  grid: { is: '[role="grid"], table[role="grid"]' },
  landmarks: { is: "nav[aria-label]" },
  link: { is: "a[href]" },
  listbox: { is: '[role="listbox"] [role="option"]', first: press },
  "menu-button": { is: '[role="menu"] [role^="menuitem"]', first: press },
  menubar: { is: '[role="menubar"], [role="menu"]', first: (page) => page.locator("#storybook-root > * *").first().click({ button: "right" }) },
  meter: { is: '[role~="meter"]' },
  radio: { is: '[role="radiogroup"] input[type="radio"]' },
  slider: { is: 'input[type="range"]' },
  switch: { is: '[role="switch"]' },
  table: { is: "table, [role=grid]" },
  tabs: { is: '[role="tablist"] [role="tab"][aria-controls]' },
  toolbar: { is: '[role="toolbar"] button[aria-haspopup]' },
  tooltip: { is: '[role="tooltip"]', first: (page) => page.keyboard.press("Tab") },
  windowsplitter: { is: '[role="separator"][aria-valuenow]' },
};

for (const { name, metadata } of components.filter((c) => c.metadata.accessibility.pattern))
  test(`${name} follows the W3C pattern it names`, async ({ page }) => {
    const { is, first } = patterns[metadata.accessibility.pattern!]!;
    await page.goto(`/iframe.html?viewMode=story&id=${storyId(`${name.toLowerCase()}--playground`)}`);
    await expect(page.locator("#storybook-root > *").first()).toBeAttached();
    // Some playgrounds start open.
    if (first && !(await page.locator(is).count())) await first(page);
    await expect(page.locator(is).first()).toBeAttached();
  });
