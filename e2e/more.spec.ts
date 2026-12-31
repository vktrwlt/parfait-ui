import { expect, test, type Page } from "@playwright/test";
import { storyId } from "./stories.js";

/** How these behave: menus, navigation, dates and data. */
test.use({ reducedMotion: "reduce" });
const open = (page: Page, id: string) => page.goto(`/iframe.html?viewMode=story&id=${storyId(id)}&globals=theme:light;a11y.manual:!true`);

test("ToggleGroup keeps one pressed, or lets several be", async ({ page }) => {
  await open(page, "togglegroup--pick-one");
  const list = page.getByRole("radio", { name: "List" });
  await list.click();
  await expect(list).toBeChecked();
  await expect(page.getByRole("radio", { name: "Board" })).not.toBeChecked();
  await list.click();
  await expect(list).toBeChecked();
  await open(page, "togglegroup--multiple");
  await page.getByRole("button", { name: "Italic" }).click();
  for (const name of ["Bold", "Italic"]) await expect(page.getByRole("button", { name })).toHaveAttribute("aria-pressed", "true");
});

test("Menu keeps picks, and opens a submenu by keyboard", async ({ page }) => {
  await open(page, "menu--groups");
  await page.getByRole("button", { name: "View" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Size" }).click();
  if (!(await page.getByRole("menu").count())) await page.getByRole("button", { name: "View" }).click();
  await expect(page.getByRole("menuitemcheckbox", { name: "Size" })).toBeChecked();
  await expect(page.getByRole("menuitemradio", { name: "Name" })).toBeChecked();
  await page.getByRole("menuitem", { name: "Share" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("menuitem", { name: "Copy link" })).toBeFocused();
});

test("ContextMenu opens at the pointer, and gives focus back", async ({ page }) => {
  await open(page, "contextmenu--on-a-card");
  const card = page.locator('[data-slot="card"]');
  const box = (await card.boundingBox())!;
  await page.mouse.click(box.x + 20, box.y + 20, { button: "right" });
  const menu = page.locator('[data-slot="menu-popup"]');
  await expect(menu).toBeVisible();
  await expect.poll(async () => Math.abs((await menu.boundingBox())!.x - box.x - 20)).toBeLessThan(8);
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
});

test("Menubar moves between menus with the arrow keys", async ({ page }) => {
  await open(page, "menubar--default");
  await page.getByRole("button", { name: "File" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("button", { name: "Edit" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menuitem", { name: "Undo" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("menuitemcheckbox", { name: "Outline" })).toBeVisible();
  await expect(page.getByRole("menuitem", { name: "Undo" })).toBeHidden();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("menuitem", { name: "Export" })).toBeVisible();
});

test("Command opens with its shortcut, filters, and closes once run", async ({ page }) => {
  await open(page, "command--in-dialog");
  await expect(page.getByRole("button", { name: /Search/ })).toBeVisible();
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.type("inv");
  await expect(page.getByRole("menuitem")).toHaveText(["Invite someone"]);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.keyboard.press("Control+k");
  await page.keyboard.type("zzz");
  await expect(page.getByText("No matches")).toBeVisible();
});

test("Drawer closes with Escape and gives focus back", async ({ page }) => {
  await open(page, "drawer--end");
  const button = page.getByRole("button", { name: "Edit project" });
  await button.click();
  const panel = page.locator('[data-slot="drawer-panel"]');
  await expect
    .poll(async () => {
      const b = (await panel.boundingBox())!;
      return Math.round(b.x + b.width);
    })
    .toBe(1280);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(button).toBeFocused();
});

test("OtpField takes a pasted code with spaces, and refuses letters", async ({ page }) => {
  await open(page, "otpfield--default");
  const input = page.getByRole("textbox", { name: /Code/ });
  await input.pressSequentially("12a3");
  await expect(input).toHaveValue("123");
  await input.fill("");
  // What a paste does.
  await page.evaluate(() => document.execCommand("insertText", false, "482 913"));
  await expect(input).toHaveValue("482913");
});

test("Pagination shows the page and stops at the ends", async ({ page }) => {
  await open(page, "pagination--few");
  await expect(page.getByRole("button", { name: "Previous page" })).toBeDisabled();
  await page.getByRole("button", { name: "Page 3" }).click();
  await expect(page.getByRole("button", { name: "Page 3" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("button", { name: "Next page" })).toBeDisabled();
});

test("Carousel says where it is, and moves", async ({ page }) => {
  await open(page, "carousel--one-at-a-time");
  await expect(page.getByRole("status")).toHaveText("1 of 3");
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("status")).toHaveText("2 of 3");
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("status")).toHaveText("3 of 3");
  await expect(page.getByRole("button", { name: "Next" })).toBeDisabled();
});

test("Resizable moves by keyboard and by dragging, within its limits", async ({ page }) => {
  await open(page, "resizable--horizontal");
  const line = page.getByRole("separator");
  await line.focus();
  await page.keyboard.press("ArrowRight");
  await expect(line).toHaveAttribute("aria-valuenow", "37");
  await page.keyboard.press("End");
  await expect(line).toHaveAttribute("aria-valuenow", "60");
  const box = (await line.boundingBox())!;
  await page.mouse.move(box.x + 6, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(20, box.y + 40);
  await page.mouse.up();
  await expect(line).toHaveAttribute("aria-valuenow", "25");
});

test("Sidebar closes to icons, and opens over the page on a phone", async ({ page }) => {
  await open(page, "sidebar--open");
  const bar = page.locator('[data-slot="sidebar"]');
  const toggle = page.getByRole("button", { name: "Sidebar" });
  const middle = async (part: string) => {
    const box = (await bar.locator(part).first().boundingBox())!;
    return box.x + box.width / 2;
  };
  /** How far the face at the bottom is from standing under the icons. */
  const offLine = async () => Math.abs((await middle('[data-slot="avatar"]')) - (await middle('[data-slot="sidebar-item"] svg')));
  expect(await offLine()).toBeLessThan(1);
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect.poll(async () => (await bar.boundingBox())!.width).toBeLessThan(90);
  expect(await offLine()).toBeLessThan(1);
  await expect(page.getByRole("link", { name: "People" })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 700 });
  await expect(bar).toBeHidden();
  await toggle.click();
  await expect(page.getByRole("dialog").getByRole("link", { name: "People" })).toBeVisible();
});

test("DataTable sorts, searches, picks across pages and hides columns", async ({ page }) => {
  await open(page, "datatable--full");
  const first = page.getByRole("rowheader").first();
  await expect(first).toHaveText("Breakwater");
  await expect(page.getByRole("rowheader").nth(3)).toHaveText("Dock 9"); // Before Dock 10.
  await page.getByRole("button", { name: "Name" }).click();
  await expect(first).toHaveText("Quay");
  await expect(page.getByRole("columnheader", { name: "Name" })).toHaveAttribute("aria-sort", "descending");
  await page.getByRole("checkbox", { name: "Select this page" }).focus();
  await page.keyboard.press("Space");
  await page.getByRole("button", { name: "Next page" }).click();
  await page
    .getByRole("checkbox", { name: /^Select [A-Z]/ })
    .first()
    .focus();
  await page.keyboard.press("Space");
  await expect(page.getByRole("status")).toHaveText("6 selected, 12 rows");
  await expect(page.getByRole("button", { name: "Delete" })).toBeVisible();
  await page.getByRole("searchbox").fill("buoy");
  await expect(page.getByRole("rowheader")).toHaveText(["Buoy"]);
  await page.getByRole("button", { name: "Columns" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Owner" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("columnheader", { name: "Owner" })).toHaveCount(0);
});

test("CodeBlock copies the code without its line numbers", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await open(page, "codeblock--file");
  await page.getByRole("button", { name: "Copy" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^import \{ Button \}[^\d]+$/);
});

test("Provider sets the language and direction", async ({ page }) => {
  await page.goto("/iframe.html?viewMode=story&id=utilities-provider--locale&globals=a11y.manual:!true");
  await expect(page.locator('[lang="ar-EG"][dir="rtl"]')).toBeVisible();
});

/** What the form would send. */
const dates = (page: Page) => page.locator('input[name="from"], input[name="to"]').evaluateAll((all) => all.map((i) => (i as HTMLInputElement).value));

test("DatePicker with isRange takes typing, sends both dates, and is required", async ({ page }) => {
  await open(page, "datepicker--range-required");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Please fill out this field.")).toBeVisible();
  await page.getByRole("spinbutton", { name: /month.*Start/i }).click();
  // Goes on from the first date to the second by itself.
  await page.keyboard.type("1224202601032027");
  expect(await dates(page)).toEqual(["2026-12-24", "2027-01-03"]);
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Please fill out this field.")).toBeHidden();
});

test("DatePicker with isRange has a calendar that closes once both days are picked", async ({ page }) => {
  await open(page, "datepicker--range");
  await page.getByRole("button", { name: /Calendar/ }).click();
  const calendar = page.getByRole("dialog");
  await expect(calendar.getByRole("grid")).toHaveCount(2);
  await calendar.getByRole("button", { name: /December 28, 2026/ }).click();
  await expect(calendar).toBeVisible();
  await calendar.getByRole("button", { name: /January 5, 2027/ }).click();
  await expect(calendar).toBeHidden();
  expect(await dates(page)).toEqual(["2026-12-28", "2027-01-05"]);
});

test("DatePicker with isRange says when the dates are the wrong way around", async ({ page }) => {
  await open(page, "datepicker--range-wrong-order");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Start date must be before end date.")).toBeVisible();
  await expect(page.locator('[data-slot="date-picker"]')).toHaveAttribute("data-invalid", "true");
});

test("Calendar with isRange works by keyboard, stops at full days, and shows one month on a phone", async ({ page }) => {
  await open(page, "calendar--range");
  await page.getByRole("button", { name: /January 4, 2027/ }).click();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  const day = (n: number) => page.locator('[data-slot="range-day"]:not([data-outside-month])').getByText(String(n), { exact: true }).last();
  await expect(day(4)).toHaveAttribute("data-start", "true");
  await expect(day(5)).toHaveAttribute("data-inside", "true");
  await expect(day(6)).toHaveAttribute("data-end", "true");
  await page.getByRole("button", { name: /January 5, 2027/ }).click();
  await expect(day(9)).toHaveAttribute("data-disabled", "true"); // Beyond the full days.
  await page.setViewportSize({ width: 390, height: 700 });
  await expect(page.getByRole("grid")).toHaveCount(1);
});

test("Calendar is as wide as its days, so the arrows stay beside the month", async ({ page }) => {
  for (const id of ["calendar--state", "calendar--selection"]) {
    await open(page, id);
    const calendars = page.locator('[data-slot="calendar"]');
    await expect(calendars.first()).toBeVisible();
    for (const calendar of await calendars.all()) {
      const width = (await calendar.boundingBox())!.width;
      // From the first day of the week in the first month to the last in the second, when there are two. The table is
      // wider than its days: it has half a gap on each side of every one.
      const days = await calendar.locator("tbody [role=button]").evaluateAll((all) => {
        const boxes = all.map((day) => day.getBoundingClientRect()).filter((box) => box.width);
        return Math.max(...boxes.map((box) => box.right)) - Math.min(...boxes.map((box) => box.left));
      });
      expect(Math.abs(width - days)).toBeLessThan(1);
    }
  }
});

test("weeks in a calendar stand apart, so a hovered day never touches a picked one", async ({ page }) => {
  for (const density of ["compact", "normal", "comfortable"])
    for (const id of ["calendar--single-day", "calendar--range"]) {
      await page.goto(`/iframe.html?viewMode=story&id=${storyId(id)}&globals=theme:light;density:${density};a11y.manual:!true`);
      await expect(page.locator('[data-slot="calendar"]')).toBeVisible();
      const gaps = await page
        .locator('[data-slot="calendar"] tbody')
        .first()
        .evaluate((body) => {
          const rows = [...body.querySelectorAll("tr")].map((row) => row.querySelector("td > *")!.getBoundingClientRect());
          return rows.slice(1).map((row, i) => Math.round(row.top - rows[i]!.bottom));
        });
      expect(gaps.length).toBeGreaterThan(3);
      expect(new Set(gaps), `${id}, ${density}`).toEqual(new Set([4]));
    }
});
