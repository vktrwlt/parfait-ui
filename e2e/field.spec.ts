import { expect, test } from "@playwright/test";
import { color, sample } from "./helpers";

test.use({ colorScheme: "light" });
test.beforeEach(({ page }) => page.goto("/"));

test("label, description and error are connected to the input", async ({ page }) => {
  const s = sample(page, "Always light");
  await expect(s.getByRole("textbox", { name: "City" })).toHaveAccessibleDescription("Where you live now.");
  const postcode = s.getByRole("textbox", { name: "Postcode" });
  await expect(postcode).toHaveAccessibleDescription("Use numbers only.");
  await expect(postcode).toHaveAttribute("aria-invalid", "true");
});

test("clicking the label focuses the input and shows the ring", async ({ page }) => {
  const s = sample(page, "Always light");
  await s.getByText("City", { exact: true }).click();
  const city = s.getByRole("textbox", { name: "City" });
  await expect(city).toBeFocused();
  await expect(city).toHaveCSS("outline-style", "solid");
});

test("invalid and disabled states", async ({ page }) => {
  const s = sample(page, "Always light");
  await expect(s.getByRole("textbox", { name: "Postcode" })).toHaveCSS("border-top-color", color("border/danger"));
  await expect(s.getByRole("textbox", { name: "Country" })).toBeDisabled();
});

test("required: starred for the eye, not in the name", async ({ page }) => {
  await sample(page, "Always light").getByRole("button", { name: "Edit profile" }).click();
  const email = page.getByRole("textbox", { name: "Email", exact: true });
  await expect(email).toHaveAttribute("required", "");
  const star = await page.getByText("Email", { exact: true }).evaluate((el) => getComputedStyle(el, "::after").content);
  expect(star).toContain("*");
});

test("browser validation shows a message, then clears", async ({ page }) => {
  await sample(page, "Always light").getByRole("button", { name: "Edit profile" }).click();
  const email = page.getByRole("textbox", { name: "Email", exact: true });
  await page.getByRole("button", { name: "Update" }).click();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator('[role=dialog] [data-slot="field-error"]')).not.toBeEmpty();
  await email.fill("sam@example.com");
  await page.getByRole("button", { name: "Update" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(sample(page, "Always light").getByText("Email: sam@example.com")).toBeVisible();
});
