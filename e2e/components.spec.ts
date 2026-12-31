import { expect, test, type Page } from "@playwright/test";
import { color, expectAccessible } from "./helpers";

const show = (page: Page, id: string, theme = "light") => page.goto(`/iframe.html?viewMode=story&id=${id}&globals=theme:${theme};a11y.manual:!true`);
// These judge a whole web page, not one component shown by itself.
const pageRules = ["landmark-one-main", "page-has-heading-one", "region"];
const px = (value: string) => parseFloat(value);

test.use({ reducedMotion: "reduce" });

test.describe("layout", () => {
  test("Grid changes its columns with the screen", async ({ page }) => {
    await show(page, "layout-grid--per-screen");
    const columns = () => page.locator('[data-slot="grid"]').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length);
    for (const [width, count] of [
      [500, 1],
      [700, 2],
      [1100, 3],
    ] as const) {
      await page.setViewportSize({ width, height: 600 });
      expect(await columns(), `${width}px wide`).toBe(count);
    }
  });

  test("Stack: rows center, columns stretch, wide rows wrap", async ({ page }) => {
    await show(page, "layout-stack--pushed-apart");
    const header = page.locator("header[data-slot=stack]");
    await expect(header).toHaveCSS("flex-direction", "column");
    await expect(header).toHaveCSS("align-items", "stretch");
    const row = header.locator("[data-slot=stack]");
    await expect(row).toHaveCSS("align-items", "center");
    await expect(row).toHaveCSS("justify-content", "space-between");
    await expect(row).toHaveCSS("flex-wrap", "wrap");
  });

  test("grow fills the row", async ({ page }) => {
    await show(page, "patterns--list");
    await expect(page.getByRole("listitem").first().locator("[data-slot=box]")).toHaveCSS("flex-grow", "1");
  });

  test("Card's own look", async ({ page }) => {
    await show(page, "layout-card--column");
    const card = page.locator('[data-slot="card"]');
    await expect(card).toHaveCSS("padding-top", "32px");
    await expect(card).toHaveCSS("background-color", color("bg/default"));
  });
});

test.describe("choices", () => {
  test("Checkbox: click its text, Space, and a dash for some", async ({ page }) => {
    await show(page, "inputs-checkbox--select-all");
    const everyone = page.getByRole("checkbox", { name: "Everyone" });
    expect(await everyone.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(true);
    await expectAccessible(page, pageRules);
    await page.getByText("Everyone").click();
    for (const name of ["Ana", "Bo", "Cy"]) await expect(page.getByRole("checkbox", { name })).toBeChecked();
    await page.getByRole("checkbox", { name: "Ana" }).focus();
    await page.keyboard.press("Space");
    await expect(page.getByRole("checkbox", { name: "Ana" })).not.toBeChecked();
    expect(await everyone.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(true);
  });

  test("Switch turns off and on", async ({ page }) => {
    await show(page, "inputs-switch--default");
    const toggle = page.getByRole("switch", { name: "Email alerts" });
    await expect(toggle).toBeChecked();
    await page.getByText("Email alerts").click();
    await expect(toggle).not.toBeChecked();
    await expectAccessible(page, pageRules);
  });

  test("RadioGroup: arrow keys move, and skip what is off", async ({ page }) => {
    await show(page, "inputs-radiogroup--default");
    await expect(page.getByRole("radiogroup", { name: "Delivery" })).toHaveAccessibleDescription("Express costs a little more.");
    await page.getByRole("radio", { name: /Standard/ }).focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("radio", { name: /Express/ })).toBeChecked();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("radio", { name: /Standard/ })).toBeChecked();
  });
});

for (const theme of ["light", "dark"]) {
  test(`Select opens, picks by keyboard, and is readable (${theme})`, async ({ page }) => {
    await show(page, "inputs-select--controlled", theme);
    const box = page.getByRole("button", { name: /Country/ });
    await expect(box).toContainText("Choose a country");
    await box.click();
    await expect(page.getByRole("option", { name: "Taiwan" })).toBeVisible();
    await expectAccessible(page, pageRules);
    await page.keyboard.press("t");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(box).toContainText("Taiwan");
    await expect(page.getByText("Picked: tw")).toBeVisible();
    // Reopened, the choice is marked.
    await box.click();
    await expect(page.getByRole("option", { name: "Taiwan" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("option", { name: "Taiwan" }).locator("svg")).toBeVisible();
    await expect(page.getByRole("option", { name: "Canada" }).locator("svg")).toBeHidden();
  });

  test(`Menu opens, moves by keyboard, and is readable (${theme})`, async ({ page }) => {
    await show(page, "navigation-menu--actions", theme);
    const button = page.getByRole("button", { name: "Actions" });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("menuitem", { name: "Rename" })).toBeFocused();
    await expectAccessible(page, pageRules);
    // Up from the first goes to the last, which is the red one.
    await page.keyboard.press("ArrowUp");
    await expect(page.getByRole("menuitem", { name: "Delete" })).toBeFocused();
    await expectAccessible(page, pageRules);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(button).toBeFocused();
  });
}

test("Select's box is the same height as Field's, and its list is as wide", async ({ page }) => {
  await show(page, "patterns--form");
  const field = (await page.locator('[data-slot="field-input"]').first().boundingBox())!;
  const select = (await page.locator('[data-slot="select-input"]').boundingBox())!;
  expect(select.height).toBe(field.height);
  expect(select.width).toBe(field.width);
  await page.locator('[data-slot="select-input"]').click();
  await expect(page.getByRole("option", { name: "Design" })).toBeVisible();
  expect((await page.locator('[data-slot="select-popup"]').boundingBox())!.width).toBeCloseTo(select.width, 0);
});

test("what opens from a forced section keeps its theme", async ({ page }) => {
  await show(page, "foundations-themes-and-density--forced-sections", "light");
  await page.getByRole("button", { name: "Open dark menu" }).click();
  await expect(page.locator('[data-slot="menu-popup"]')).toHaveCSS("background-color", color("bg/default", "dark"));
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toBeHidden();
  await page.getByRole("button", { name: /Size \(dark\)/ }).click();
  await expect(page.locator('[data-slot="select-popup"]')).toHaveCSS("background-color", color("bg/default", "dark"));
});

test("Table: reads as a table, numbers line up, and scrolls by keyboard only when needed", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 600 });
  await show(page, "data-display-table--with-actions");
  await expect(page.getByRole("table", { name: "Invoices" })).toBeVisible();
  await expect(page.getByRole("rowheader", { name: "INV-104" })).toBeVisible();
  await expect(page.getByRole("columnheader", { name: "Actions" })).toBeAttached();
  await expect(page.getByRole("cell", { name: "$86.50" })).toHaveCSS("text-align", "end");
  const scroller = page.locator('[data-slot="table-scroller"]');
  await expect(scroller).not.toHaveAttribute("tabindex", "0");
  await page.setViewportSize({ width: 260, height: 600 });
  await expect(scroller).toHaveAttribute("tabindex", "0");
  await expectAccessible(page, pageRules);
});

test("Text and Heading sizes, and Alert roles", async ({ page }) => {
  await show(page, "text-heading--levels");
  const size = (name: string) =>
    page
      .getByRole("heading", { name })
      .evaluate((el) => getComputedStyle(el).fontSize)
      .then(px);
  expect([await size("Settings"), await size("Notifications"), await size("Email")]).toEqual([28, 22, 16]);
  await show(page, "feedback-alert--all-tones");
  await expect(page.getByRole("alert")).toHaveText(/couldn't save/);
  await expect(page.getByRole("status")).toHaveCount(3);
});

test("marks are level with the small letters of their first line of text", async ({ page }) => {
  for (const [id, mark] of [
    ["inputs-checkbox--consent", "checkbox-button"],
    ["inputs-switch--default", "switch"],
    ["inputs-radiogroup--default", "radio-button"],
  ]) {
    await show(page, id);
    const off = await page
      .locator(`[data-slot="${mark}"]`)
      .first()
      .evaluate((label) => {
        const spans = [...label.querySelectorAll(":scope > span")].filter((s) => s.getBoundingClientRect().width > 4);
        const middle = (el: Element) => {
          const r = el.getBoundingClientRect();
          return r.top + r.height / 2;
        };
        return middle(spans[0]!) - middle(spans[1]!);
      });
    // Just below the middle of the line. "Middles" in Storybook measures the letters themselves.
    expect(Math.abs(off - 1), `${mark}: ${off}`).toBeLessThan(0.6);
  }
});

test("Card's style props win over its look, one at a time", async ({ page }) => {
  await show(page, "layout-card--changed");
  const card = page.locator('[data-slot="card"]');
  await expect(card).toHaveCSS("padding-left", "12px");
  await expect(card).toHaveCSS("column-gap", "4px");
  await expect(card).toHaveCSS("flex-direction", "row");
  await expect(card).toHaveCSS("align-items", "center");
  await expect(card).toHaveCSS("background-color", color("bg/subtle"));
  await expect(card).toHaveCSS("border-top-color", color("border/accent"));
  await expect(card).toHaveCSS("border-top-left-radius", "8px");
});

test("a missed required checkbox says why, and stops saying it once ticked", async ({ page }) => {
  await show(page, "inputs-checkbox--required");
  const budget = page.getByRole("checkbox", { name: "I have checked the budget" });
  const terms = page.getByRole("checkbox", { name: "I accept the terms" });
  await expect(page.locator('[data-slot="checkbox-error"]')).toHaveCount(0);
  await page.getByRole("button", { name: "Send" }).click();
  await expect(budget).toBeFocused();
  await expect(budget).toHaveAccessibleDescription(/.+/);
  await expect(terms).toHaveAccessibleDescription("Accept the terms to go on.");
  await expectAccessible(page, pageRules);
  await page.getByText("I have checked the budget").click();
  await page.getByText("I accept the terms").click();
  await expect(page.locator('[data-slot="checkbox-error"]')).toHaveCount(0);
});

test("descriptions belong to their own option", async ({ page }) => {
  await show(page, "inputs-radiogroup--descriptions");
  await expect(page.getByRole("radio", { name: "Team", exact: true })).toHaveAccessibleDescription(/Everyone on your team/);
  await expect(page.getByRole("radio", { name: "Private", exact: true })).toHaveAccessibleDescription(/Only you/);
  await page.getByText("Private", { exact: true }).click();
  await expect(page.getByRole("radio", { name: "Private", exact: true })).toBeChecked();
  await show(page, "inputs-checkbox--consent");
  await expect(page.getByRole("checkbox", { name: "Send me product news" })).toHaveAccessibleDescription("About once a month.");
});

test("Field.TextArea matches Field.Input and takes several lines", async ({ page }) => {
  await show(page, "inputs-field--text-area");
  const box = page.getByRole("textbox", { name: "Notes" });
  await box.fill("one\ntwo");
  await expect(box).toHaveValue("one\ntwo");
  await expect(box).toHaveAccessibleDescription("Only your team sees these.");
  const look = (el: Element) => {
    const s = getComputedStyle(el);
    return [s.fontFamily, s.fontSize, s.paddingLeft, s.borderRadius, s.backgroundColor, s.color].join();
  };
  await box.blur();
  const area = await box.evaluate(look);
  await show(page, "inputs-field--default");
  expect(await page.getByRole("textbox").evaluate(look)).toBe(area);
});

test("the page example: error, retry, filter, remove, and centered with no gap at the edge", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await show(page, "patterns--page");
  await expect(page.getByRole("alert")).toContainText("We couldn't load your tasks");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("listitem")).toHaveCount(2);
  const title = (await page.getByRole("heading", { name: "Tasks" }).boundingBox())!;
  const firstCard = (await page.locator('[data-slot="card"]').first().boundingBox())!;
  expect(firstCard.y - title.y - title.height, "one gap under the title").toBeCloseTo(32, 0);
  const main = (await page.getByRole("main").boundingBox())!;
  expect(main.width).toBe(720);
  expect(main.x).toBeCloseTo(((await page.evaluate(() => document.documentElement.clientWidth)) - 720) / 2, 0);
  await expectAccessible(page);
  await page.getByRole("button", { name: "Remove Book the room" }).click();
  await expect(page.getByRole("status")).toContainText("“Book the room” was removed.");
  await page.getByRole("button", { name: "Remove Send the invites" }).click();
  await expect(page.getByText("There are no tasks yet.")).toBeVisible();
  await page.setViewportSize({ width: 375, height: 700 });
  expect((await page.getByRole("main").boundingBox())!.x).toBe(0);
});

for (const [density, title, actions] of [
  ["compact", 4, 16],
  ["normal", 4, 16],
  ["comfortable", 4, 20],
] as const)
  test(`Alert keeps its title, text and buttons apart (${density})`, async ({ page }) => {
    await page.goto(`/iframe.html?viewMode=story&id=feedback-alert--all-tones&globals=density:${density}`);
    const alert = page.locator('[data-slot="alert"]').filter({ hasText: "Your trial ends" });
    const box = async (text: string) => (await alert.getByText(text, { exact: true }).boundingBox())!;
    const [head, text] = [await box("Your trial ends in 3 days"), await box("Add a card to keep your projects.")];
    const button = (await alert.getByRole("button").boundingBox())!;
    expect(text.y - head.y - head.height).toBeCloseTo(title, 0);
    expect(button.y - text.y - text.height).toBeCloseTo(actions, 0);
    expect(button.x).toBeCloseTo(text.x, 0);
  });

test("an icon-only button is square, and one with words is not", async ({ page }) => {
  await show(page, "inputs-button--with-icon");
  const size = async (exact: string) => (await page.locator(`[data-slot="button"]${exact}`).boundingBox())!;
  const icon = await size("[aria-label]");
  expect(icon.width).toBeCloseTo(icon.height, 0);
  await expect(page.locator('[data-slot="button"][aria-label]')).toHaveCSS("padding-left", "0px");
  expect((await size(":not([aria-label])")).width).toBeGreaterThan(100);
});

test("a divided list has lines between rows only, and lines up with its card", async ({ page }) => {
  await show(page, "patterns--list");
  const rows = page.getByRole("listitem");
  await expect(rows.first()).toHaveCSS("border-top-width", "0px");
  await expect(rows.first()).toHaveCSS("padding-top", "0px");
  await expect(rows.nth(1)).toHaveCSS("border-top-width", "1px");
  await expect(rows.nth(1)).toHaveCSS("padding-top", "16px");
  await expect(rows.last()).toHaveCSS("padding-bottom", "0px");
});
