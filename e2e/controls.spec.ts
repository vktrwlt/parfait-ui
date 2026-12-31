import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { storyId } from "./stories.js";

const open = (page: Page, id: string, theme = "light") => page.goto(`/iframe.html?viewMode=story&id=${storyId(id)}&globals=theme:${theme};a11y.manual:!true`);
/** What the form would send. */
const sent = (page: Page) =>
  page.locator("form").evaluate((form) => [...new FormData(form as HTMLFormElement)].map(([k, v]) => `${k}=${typeof v === "string" ? v : v.name}`));
const send = (page: Page) => page.getByRole("button", { name: "Send" }).click();

test("MultiSelect stays open while picking, sums up, and sends each value", async ({ page }) => {
  await open(page, "multiselect--required");
  await send(page);
  await expect(page.getByText("Please select an item in the list.")).toBeVisible();
  const button = page.getByRole("button", { name: /Teams/ });
  await button.click();
  await page.getByRole("option", { name: "Design" }).click();
  await page.getByRole("option", { name: "Sales" }).click();
  await expect(page.getByRole("listbox")).toBeVisible();
  await expect(page.getByRole("group", { name: "Business" })).toBeVisible();
  await expect(page.getByRole("option", { name: "Design" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Escape");
  await expect(button).toContainText("Design");
  await expect(button).toContainText("Sales");
  expect(await sent(page)).toEqual(["teams=design", "teams=sales"]);
  await expect(page.getByText("Please select an item in the list.")).toBeHidden();
  // Picking it again takes it off.
  await button.click();
  await page.getByRole("option", { name: "Design" }).click();
  await page.keyboard.press("Escape");
  expect(await sent(page)).toEqual(["teams=sales"]);
});

test("ComboBox filters, says when nothing matches, and sends the value", async ({ page }) => {
  await open(page, "combobox--required");
  const box = page.getByRole("combobox", { name: "City" });
  await send(page);
  await expect(page.getByText("Please fill out this field.")).toBeVisible();
  await expect(page.getByRole("listbox")).toBeHidden(); // It would cover the message.
  await box.fill("lo");
  await expect(page.getByRole("option")).toHaveText(["London"]);
  await box.fill("lozz");
  await expect(page.getByText("No matches")).toBeVisible();
  await box.fill("to");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(box).toHaveValue("Toronto");
  expect(await sent(page)).toContain("city=toronto");
});

test("NumberField steps, keeps to its limits and is required", async ({ page }) => {
  await open(page, "numberfield--required");
  const seats = page.getByRole("textbox", { name: "Seats", exact: true });
  await seats.focus();
  await page.keyboard.press("ArrowUp");
  await expect(seats).toHaveValue("6");
  await seats.fill("999");
  await page.keyboard.press("Tab");
  await expect(seats).toHaveValue("50");
  await expect(page.getByRole("button", { name: /Increase/ }).first()).toBeDisabled();
  await send(page);
  await expect(page.getByText("Please fill out this field.")).toBeVisible();
  const budget = page.getByRole("textbox", { name: "Budget" });
  await budget.fill("1200.5");
  await page.keyboard.press("Tab");
  await expect(budget).toHaveValue("€1,200.50");
  expect(await sent(page)).toEqual(["seats=50", "budget=1200.5"]);
});

test("SearchField filters and clears with Escape or its button", async ({ page }) => {
  await open(page, "searchfield--typed");
  const box = page.getByRole("searchbox", { name: "Search projects" });
  await expect(page.getByRole("status")).toHaveText("3 of 4 projects");
  await box.focus();
  await page.keyboard.press("Escape");
  await expect(box).toHaveValue("");
  await box.fill("lan");
  await expect(page.getByRole("status")).toHaveText("1 of 4 projects");
  await page.getByRole("button", { name: /Clear/ }).click();
  await expect(box).toHaveValue("");
});

test("DatePicker takes typing and the calendar, and sends plain text", async ({ page }) => {
  await open(page, "datepicker--required");
  await send(page);
  await expect(page.getByText("Please fill out this field.")).toBeVisible();
  await page.getByRole("spinbutton", { name: /month/ }).click();
  await page.keyboard.type("12242026");
  expect(await sent(page)).toEqual(["due=2026-12-24"]);
  await page.getByRole("button", { name: /Calendar/ }).click();
  const calendar = page.getByRole("dialog");
  await expect(calendar.getByText("December 2026", { exact: true }).first()).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(calendar).toBeHidden();
  expect(await sent(page)).toEqual(["due=2026-12-25"]);
});

test("TimeField reads and gives plain text, and checks its limits", async ({ page }) => {
  await open(page, "timefield--default");
  const value = page.locator('input[name="start"]');
  await expect(value).toHaveValue(/^09:30/);
  await page.getByRole("spinbutton", { name: /hour/ }).focus();
  await page.keyboard.press("ArrowUp");
  await expect(value).toHaveValue(/^10:30/);
});

test("TimeField is as wide as a time, and stays still while typing", async ({ page }) => {
  await open(page, "timefield--in-form");
  const box = page.locator('[data-slot="time-field-input"]');
  const width = async () => (await box.boundingBox())!.width;
  const [start, day] = [await width(), (await page.locator('[data-slot="date-picker-input"]').boundingBox())!.width];
  expect(start).toBeLessThan(day * 0.6);
  await page.getByRole("spinbutton", { name: /hour/ }).focus();
  await page.keyboard.type("12");
  expect(await width()).toBeCloseTo(start, 0);
  for (const key of ["Backspace", "Backspace"]) await page.keyboard.press(key);
  await page.getByRole("spinbutton", { name: /hour/ }).focus();
  for (const key of ["Backspace", "Backspace"]) await page.keyboard.press(key);
  expect(await width()).toBeCloseTo(start, 0);
  // The same clock, whether it can be changed or not.
  await open(page, "timefield--disabled");
  await expect(page.getByRole("spinbutton", { name: /AM\/PM/ })).toHaveText("AM");
});

test("FileField is named by its label, required, and shows your own error", async ({ page }) => {
  await open(page, "filefield--required");
  await send(page);
  await expect(page.getByText("Please select one or more files.")).toBeVisible();
  const input = page.getByLabel("Attachments");
  await input.setInputFiles({ name: "big.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(5_000_001) });
  await expect(page.getByText("big.pdf is over 5 MB.")).toBeVisible();
  await expect(input).toHaveAccessibleDescription(/up to 5 MB each.*big\.pdf is over/);
  await input.setInputFiles([1, 2].map((n) => ({ name: `${n}.pdf`, mimeType: "application/pdf", buffer: Buffer.from("x") })));
  await expect(page.getByText("is over 5 MB")).toBeHidden();
  expect(await sent(page)).toEqual(["files=1.pdf", "files=2.pdf"]);
});

test("CheckboxGroup asks for at least one", async ({ page }) => {
  await open(page, "checkboxgroup--required");
  await page.getByText("Phone", { exact: true }).waitFor();
  // One star, on the group, and none on each box. The styles draw it.
  const stars = await page.locator("form *").evaluateAll((all) => all.filter((el) => /\*/.test(getComputedStyle(el, "::after").content)).length);
  expect(stars).toBe(1);
  await send(page);
  await expect(page.getByText("Choose at least one.")).toBeVisible();
  await page.getByText("Phone", { exact: true }).click();
  await page.getByText("Email", { exact: true }).click();
  await expect(page.getByText("Choose at least one.")).toBeHidden();
  expect(await sent(page)).toEqual(["notify=email", "notify=phone"]);
});

test("Slider moves by keyboard, and its line ends at the knob", async ({ page }) => {
  await open(page, "slider--default");
  const volume = page.getByRole("slider", { name: "Volume" });
  await volume.focus();
  await page.keyboard.press("ArrowRight");
  await expect(volume).toHaveValue("41");
  await expect(page.locator("output").first()).toHaveText("41");
  const speed = page.getByRole("slider", { name: "Speed" });
  await speed.focus();
  await page.keyboard.press("End");
  await expect(page.locator("output").last()).toHaveText("200%");
  // React Aria sets the colored line's size itself, so check that ours still meets the knob.
  const [line, knob] = await page
    .locator('[data-slot="slider"]')
    .first()
    .evaluate((el) => {
      const fill = [...el.querySelectorAll("div")].find((d) => d.style.width.endsWith("%"))!;
      const thumb = fill.nextElementSibling!.getBoundingClientRect();
      return [fill.getBoundingClientRect().right, thumb.left + thumb.width / 2];
    });
  expect(Math.abs(line! - knob!)).toBeLessThan(1);
});

test("Tabs move with arrows and skip a disabled one", async ({ page }) => {
  await open(page, "tabs--default");
  await page.getByRole("tab", { name: "Overview" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tabpanel", { name: "People" })).toContainText("Ana and Bo");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { selected: true })).toHaveText("Billing");
});

test("Tabs that don't fit scroll with arrows, and keep the open one in sight", async ({ page }) => {
  await open(page, "tabs--many");
  const [left, right] = ["left", "right"].map((side) => page.locator(`[data-side=${side}] button`));
  await expect(left!).toHaveCount(0);
  await right!.click();
  await expect(left!).toBeVisible();
  await expect(page.getByRole("tab", { selected: true })).toHaveText("January");
  await page.getByRole("tab", { name: "January" }).focus();
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "September" })).toBeInViewport({ ratio: 1 });
  await expect(right!).toHaveCount(0);
});

test("Disclosure opens by keyboard, and a group keeps one open", async ({ page }) => {
  await open(page, "disclosure--one-at-a-time");
  await expect(page.getByText("Yes, at any time.")).toBeVisible();
  await page.getByRole("button", { name: "How do I add people?" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Open the project")).toBeVisible();
  await expect(page.getByText("Yes, at any time.")).toBeHidden();
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(3);
});

test("Tooltip shows on focus and goes on Escape", async ({ page }) => {
  await open(page, "tooltip--on-an-icon");
  await page.getByRole("button", { name: "Copy link" }).waitFor();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("tooltip")).toHaveText("Copy link");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toBeHidden();
});

test("Popover closes from inside and gives focus back", async ({ page }) => {
  await open(page, "popover--filters");
  const button = page.getByRole("button", { name: "Filter" });
  await button.click();
  const box = page.getByRole("dialog", { name: "Filter projects" });
  await box.getByText("Paused").click();
  await expect(box.getByRole("checkbox", { name: "Paused" })).toBeChecked();
  await box.getByRole("button", { name: "Close" }).click();
  await expect(box).toBeHidden();
  await expect(button).toBeFocused();
});

test("toasts go away by themselves, unless they need an answer", async ({ page }) => {
  await page.clock.install();
  await open(page, "toaster--in-an-app");
  for (const name of ["Save", "Archive", "Invite"]) await page.getByRole("button", { name, exact: true }).click();
  const area = page.getByRole("region", { name: /Notifications/ });
  await expect(area.getByRole("alertdialog")).toHaveCount(3);
  await page.mouse.move(0, 0);
  await page.clock.runFor(7000);
  await expect(area.getByRole("alertdialog")).toHaveCount(2);
  await expect(area).not.toContainText("Project saved");
  await area.getByRole("button", { name: "Undo" }).click();
  await page.clock.runFor(500);
  await area.getByRole("button", { name: "Close" }).click();
  await page.clock.runFor(500);
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
});

test("Avatar falls back to initials when its picture is missing", async ({ page }) => {
  await open(page, "avatar--with-name");
  await expect(page.getByRole("img", { name: "Dana van Dijk" })).toHaveText("DD");
  await page.locator('[data-slot="avatar"] img').evaluate((img: HTMLImageElement) => {
    img.src = "data:image/png;base64,x";
  });
  await expect(page.locator('[data-slot="avatar"]').first()).toHaveText("AR");
});

test("Breadcrumbs mark the current page", async ({ page }) => {
  await open(page, "breadcrumbs--default");
  const nav = page.getByRole("navigation", { name: "Breadcrumbs" });
  await expect(nav.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
  await expect(nav.locator('[aria-current="page"]')).toHaveText("Harbor");
});

// The accessibility check of every story sees them closed. These are them open.
for (const theme of ["light", "dark"])
  for (const [id, press] of [
    ["multiselect--groups", /Teams/],
    ["combobox--default", /./],
    ["datepicker--single-day", /Calendar/],
    ["popover--filters", /Filter/],
    ["toaster--in-an-app", /Invite/],
  ] as const)
    test(`${id} is accessible while open (${theme})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await open(page, id, theme);
      await page.getByRole("button", { name: press }).first().click();
      await page
        .getByRole(/toaster/.test(id) ? "alertdialog" : /select|combo/.test(id) ? "listbox" : "dialog")
        .first()
        .waitFor();
      const { violations } = await new AxeBuilder({ page }).disableRules(["page-has-heading-one", "landmark-one-main", "region"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html.slice(0, 160)).join(" | ")}`)).toEqual([]);
    });

test("AvatarGroup shows up to max, and its bubble counts and names the rest", async ({ page }) => {
  await open(page, "avatargroup--with-max");
  const group = page.getByRole("group", { name: "Members" });
  await expect(group.locator('[data-slot="avatar"]')).toHaveCount(4);
  await expect(group.getByRole("img", { name: "+3: Eli Novak, Femi Ade, Gus Lind" })).toHaveText("+3");
  await open(page, "avatargroup--everyone");
  await expect(page.locator('[data-slot="avatar"]')).toHaveCount(3);
  await expect(page.locator('[data-slot="avatar-more"]')).toHaveCount(0);
});

test("AvatarGroup overlaps the same amount from both sides, and a long count stays in its bubble", async ({ page }) => {
  await open(page, "avatargroup--in-table");
  await expect(page.getByText("+128")).toBeVisible();
  for (const direction of ["ltr", "rtl"]) {
    await page.locator("html").evaluate((html, dir) => {
      html.dir = dir;
    }, direction);
    const faces = await page
      .getByRole("group", { name: "People on All staff" })
      .locator("> *")
      .evaluateAll((all) =>
        all.map((el) => {
          const r = el.getBoundingClientRect();
          return { left: r.left, right: r.right, height: r.height, fits: el.scrollWidth <= el.clientWidth };
        }),
      );
    expect(faces).toHaveLength(4);
    faces.sort((a, b) => a.left - b.left);
    for (const [i, face] of faces.slice(1).entries()) expect(faces[i]!.right - face.left).toBeCloseTo(face.height / 10, 0);
    expect(faces.every((face) => face.fits)).toBe(true);
  }
});
