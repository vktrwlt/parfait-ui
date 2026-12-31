import { expect, test } from "@playwright/test";
import { sample } from "./helpers";

for (const scheme of ["light", "dark"] as const) {
  test.describe(scheme, () => {
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await page.goto("/");
    });

    for (const density of ["compact", "normal", "comfortable"])
      test(`components, ${density}`, async ({ page }) => {
        await page.getByRole("button", { name: `Use ${density}` }).click();
        await expect(sample(page, "Page theme sample")).toHaveScreenshot(`components-${scheme}-${density}.png`);
      });

    test("dialog", async ({ page }) => {
      await sample(page, "Page theme sample").getByRole("button", { name: "Edit profile" }).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await expect(page).toHaveScreenshot(`dialog-${scheme}.png`);
    });
  });
}
