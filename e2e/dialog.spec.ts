import { expect, test, type Page } from "@playwright/test";
import { color, expectAccessible, sample } from "./helpers";

const open = (page: Page, button: string, section = "Page theme sample") => sample(page, section).getByRole("button", { name: button }).click();

for (const scheme of ["light", "dark"] as const) {
  test(`${scheme}: accessible while open, with an error showing`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    await page.goto("/");
    await open(page, "Edit profile");
    await page.getByRole("button", { name: "Update" }).click();
    await expect(page.locator('[role=dialog] [data-slot="field-error"]')).toBeVisible();
    await expectAccessible(page);
  });
}

test.describe("behavior", () => {
  test.use({ colorScheme: "light" });
  test.beforeEach(({ page }) => page.goto("/"));

  test("named by its title, focuses the first field, returns focus on Escape", async ({ page }) => {
    await open(page, "Edit profile");
    await expect(page.getByRole("dialog", { name: "Edit profile" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Email", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(sample(page, "Page theme sample").getByRole("button", { name: "Edit profile" })).toBeFocused();
  });

  test("Tab stays inside", async ({ page }) => {
    await open(page, "Edit profile");
    await expect(page.getByRole("textbox", { name: "Email", exact: true })).toBeFocused();
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => !!document.activeElement?.closest("[role=dialog]"))).toBe(true);
    }
  });

  test("closes from a slot=close button and an outside click", async ({ page }) => {
    await open(page, "Edit profile");
    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await open(page, "Edit profile");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("an alert dialog ignores outside clicks", async ({ page }) => {
    await open(page, "Delete account");
    const alert = page.getByRole("alertdialog", { name: "Delete your account?" });
    await expect(alert).toBeVisible();
    await page.mouse.click(5, 5);
    await page.waitForTimeout(400);
    await expect(alert).toBeVisible();
  });

  test("takes the theme of the section it was opened from", async ({ page }) => {
    const panel = page.locator('[data-slot="dialog-panel"]');
    await open(page, "Edit profile", "Always dark");
    await expect(panel).toHaveCSS("background-color", color("bg/default", "dark"));
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await open(page, "Edit profile");
    await expect(panel).toHaveCSS("background-color", color("bg/default"));
  });

  test("long content scrolls inside, buttons stay in view, also on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 600 });
    await open(page, "Read terms");
    await expect(page.getByRole("button", { name: "Done" })).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("heading", { name: "Terms" })).toBeInViewport({ ratio: 1 });
    const body = page.locator('[data-slot="dialog-body"]');
    expect(await body.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  });
});
