import { expect, test } from "@playwright/test";
import { sample } from "./helpers";

test("the page's Provider sets the page, and forced sections keep the page's density", async ({ page }) => {
  await page.goto("/");
  const settings = page.locator("[data-slot=page-settings]");
  await expect(settings).toHaveAttribute("data-page-theme", "system");
  await expect(settings).toHaveAttribute("data-page-density", "normal");
  const small = sample(page, "Always dark").getByRole("button", { name: "Small" });
  await expect(small).toHaveCSS("min-height", "36px");
  await page.getByRole("button", { name: "Use comfortable" }).click();
  await expect(settings).toHaveAttribute("data-page-density", "comfortable");
  await expect(small).toHaveCSS("min-height", "40px");
  await sample(page, "Page theme sample").getByRole("button", { name: "Edit profile" }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("padding-top", "40px");
});
