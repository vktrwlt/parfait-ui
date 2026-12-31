import { expect, test, type Page } from "@playwright/test";
import { expectAccessible } from "./helpers";

const open = (page: Page, id: string) => page.goto(`/iframe.html?viewMode=story&id=patterns--${id}&globals=a11y.manual:!true`);
const email = (page: Page) => page.getByRole("textbox", { name: "Email" });
const taken = "This email is already used.";

test("form: browser checks run, then a server error shows on its field", async ({ page }) => {
  await open(page, "form");
  const submit = page.getByRole("button", { name: "Create account" });
  await submit.click();
  await expect(email(page)).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Sent 0 times")).toBeVisible();

  await page.getByRole("textbox", { name: "Name" }).fill("Ana");
  await pickRole(page);
  await email(page).fill("taken@example.com");
  await submit.click();
  await expect(email(page)).toHaveAccessibleDescription(taken);
  await expect(email(page)).toHaveAttribute("aria-invalid", "true");
  await expect(email(page)).toBeFocused();
  await expectAccessible(page, ["landmark-one-main", "page-has-heading-one", "region"]);
});

for (const how of ["click", "Enter"] as const)
  test(`form: a server error doesn't block trying again (${how})`, async ({ page }) => {
    await open(page, "form");
    const submit = () => (how === "click" ? page.getByRole("button", { name: "Create account" }).click() : email(page).press("Enter"));
    await page.getByRole("textbox", { name: "Name" }).fill("Ana");
    await pickRole(page);
    await email(page).fill("taken@example.com");
    await submit();
    await expect(page.getByText(taken)).toBeVisible();
    await submit();
    await expect(page.getByText("Sent 2 times")).toBeVisible();
    await expect(page.getByText(taken)).toBeVisible();
    // Editing hides it, and the browser's own checks are back.
    await email(page).fill("");
    await expect(page.getByText(taken)).toBeHidden();
    await submit();
    await expect(email(page)).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Sent 2 times")).toBeVisible();
  });

test("form in a dialog: stays open while sending and on error, closes on success", async ({ page }) => {
  await open(page, "form-in-dialog");
  const dialog = page.getByRole("dialog");
  await page.getByRole("button", { name: "Invite" }).click();
  await email(page).fill("taken@example.com");
  await email(page).press("Enter");
  await email(page).press("Enter");
  await page.keyboard.press("Escape");
  await expect(dialog.getByText(taken)).toBeVisible();
  await expect(email(page)).toHaveValue("taken@example.com");
  await expect(page.getByText("Sent 1 times")).toBeAttached();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: "Invite" }).click();
  await expect(email(page)).toHaveValue("");
  await expect(dialog.getByText(taken)).toBeHidden();
  await email(page).fill("ana@example.com");
  await dialog.getByRole("button", { name: "Send invite" }).click();
  await expect(dialog).toBeHidden();
});

test("form in a dialog: keeps the dialog's spacing, and scrolls when short", async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 200 });
  await open(page, "form-in-dialog");
  await page.getByRole("button", { name: "Invite" }).click();
  const form = page.locator("[role=dialog] > form");
  await expect(form).toHaveCSS("row-gap", "20px");
  await expect(page.getByRole("button", { name: "Send invite" })).toBeInViewport({ ratio: 1 });
  expect(await page.locator('[data-slot="dialog-body"]').evaluate((b) => b.scrollHeight > b.clientHeight)).toBe(true);
});

test("isInvalid={false} leaves the browser's checks on", async ({ page }) => {
  await page.goto("/iframe.html?viewMode=story&id=inputs-field--not-invalid&globals=a11y.manual:!true");
  await page.getByRole("button", { name: "Submit" }).click();
  const input = page.getByRole("textbox");
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator('[data-slot="field-error"]')).not.toBeEmpty();
});

test("list: text beside a button sits on the same line", async ({ page }) => {
  await open(page, "list");
  const row = page.getByRole("listitem").first();
  // An empty inline block sits exactly on the baseline of the text it is next to.
  const baseline = (text: string) =>
    row.getByText(text, { exact: true }).evaluate((el) => {
      const mark = document.createElement("span");
      mark.style.cssText = "display:inline-block;width:0;height:0";
      const words = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode()!;
      words.parentNode!.insertBefore(mark, words);
      const y = mark.getBoundingClientRect().bottom;
      mark.remove();
      return y;
    });
  expect(Math.abs((await baseline("Editor")) - (await baseline("Remove")))).toBeLessThan(0.3);
});

for (const scheme of ["light", "dark"] as const)
  test(`list: Remove is solid danger, and readable at rest, hovered and pressed (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    await open(page, "list");
    const skip = ["landmark-one-main", "page-has-heading-one", "region"];
    const remove = page.getByRole("button", { name: "Remove Ana Ruiz" });
    await expect(remove).toHaveCSS("background-color", scheme === "light" ? "rgb(205, 32, 39)" : "rgb(255, 180, 168)");
    await expectAccessible(page, skip);
    await remove.hover();
    await expect(remove).toHaveAttribute("data-hovered", "true");
    await expectAccessible(page, skip);
    await page.mouse.down();
    await expect(remove).toHaveAttribute("data-pressed", "true");
    await expectAccessible(page, skip);
    await page.mouse.up();
  });

async function pickRole(page: Page) {
  await page.getByRole("button", { name: /What do you do/ }).click();
  await page.getByRole("option", { name: "Design" }).click();
}
