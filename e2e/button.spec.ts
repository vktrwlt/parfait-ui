import { expect, test, type Locator, type Page } from "@playwright/test";
import { color, expectAccessible, sample } from "./helpers";

const css = (l: Locator, prop: string) => l.evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);
const primary = (page: Page, name: string) => sample(page, name).getByRole("button", { name: "primary", exact: true });

const LIGHT = color("bg/primary");
const DARK = color("bg/primary", "dark");

for (const scheme of ["light", "dark"] as const) {
  test.describe(`system set to ${scheme}`, () => {
    test.use({ colorScheme: scheme });
    test.beforeEach(({ page }) => page.goto("/"));

    test("page follows the system, sections can override it", async ({ page }) => {
      await expect(primary(page, "Page theme sample")).toHaveCSS("background-color", scheme === "light" ? LIGHT : DARK);
      await expect(primary(page, "Always light")).toHaveCSS("background-color", LIGHT);
      await expect(primary(page, "Always dark")).toHaveCSS("background-color", DARK);
      await expect(sample(page, "Always light")).toHaveCSS("color", color("fg/default"));
      await expect(sample(page, "Always dark")).toHaveCSS("color", color("fg/default", "dark"));
    });

    test("no accessibility problems, including contrast", async ({ page }) => {
      await expectAccessible(page);
    });
  });
}

test.describe("button", () => {
  test.use({ colorScheme: "light" });
  test.beforeEach(({ page }) => page.goto("/"));

  test("data-theme on the page overrides the system", async ({ page }) => {
    await page.getByRole("button", { name: "Use dark" }).click();
    await expect(primary(page, "Page theme sample")).toHaveCSS("background-color", DARK);
    await page.getByRole("button", { name: "Use system" }).click();
    await expect(primary(page, "Page theme sample")).toHaveCSS("background-color", LIGHT);
  });

  test("hover and pressed colors", async ({ page }) => {
    const b = primary(page, "Always light");
    await b.hover();
    await expect(b).toHaveCSS("background-color", color("bg/primaryHovered"));
    await page.mouse.down();
    await expect(b).toHaveCSS("background-color", color("bg/primaryPressed"));
    await page.mouse.up();
  });

  test("keyboard: focus ring, Enter, Space, skips disabled", async ({ page }) => {
    const s = sample(page, "Always light");
    const large = s.getByRole("button", { name: "Large" });
    await large.focus();
    await page.keyboard.press("Tab");
    const square = s.getByRole("button", { name: "Square" });
    await expect(square).toBeFocused();
    expect(await css(square, "outline-style")).toBe("solid");
    const counter = s.getByRole("button", { name: /^Pressed/ });
    await counter.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Space");
    await expect(counter).toHaveText("Pressed 2");
  });

  test("mouse clicks do not show the focus ring", async ({ page }) => {
    const b = primary(page, "Always light");
    await b.click();
    expect(await css(b, "outline-style")).toBe("none");
  });

  test("pending keeps width, focus and name", async ({ page }) => {
    const b = sample(page, "Always light").getByRole("button", { name: /Save/ });
    const before = await b.boundingBox();
    await b.click();
    await expect(b).toHaveAttribute("data-pending", "true");
    await expect(b.getByRole("progressbar", { name: "Loading" })).toBeVisible();
    await expect(b).toBeFocused();
    await expect(b).toHaveAccessibleName(/Save/);
    expect((await b.boundingBox())!.width).toBeCloseTo(before!.width, 1);
  });

  test("plain app CSS wins without !important", async ({ page }) => {
    await expect(sample(page, "Always light").getByRole("button", { name: "Square" })).toHaveCSS("border-radius", "0px");
  });

  test("plain app CSS can't change the theme, on the page or in sections", async ({ page }) => {
    await page.addStyleTag({ content: ":root, [data-theme] { --parfait-bg-primary: rgb(90, 40, 160); }" });
    for (const name of ["Page theme sample", "Always light", "Always dark"])
      await expect(primary(page, name)).not.toHaveCSS("background-color", "rgb(90, 40, 160)");
  });
});

test("text next to a number has a normal space", async ({ page }) => {
  await page.goto("/");
  const label = sample(page, "Always light").getByRole("button", { name: "Pressed 0" }).locator("[data-slot=button-label]");
  await expect(label.locator("> *")).toHaveCount(1);
});

/** How far the drawn letters sit below the middle of the button, in CSS pixels. */
async function textOffset(page: Page, name: string, letters: string) {
  const b = await sample(page, "Always light").locator("button", { hasText: name }).elementHandle();
  await b!.$eval("[data-slot=button-label] > span", (el, t) => (el.textContent = t), letters);
  const png = (await b!.screenshot()).toString("base64");
  const height = (await b!.boundingBox())!.height;
  await b!.$eval("[data-slot=button-label] > span", (el, t) => (el.textContent = t), name);
  return page.evaluate(
    async ([data, h]) => {
      const img = new Image();
      img.src = `data:image/png;base64,${data}`;
      await img.decode();
      const ctx = new OffscreenCanvas(img.width, img.height).getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const px = ctx.getImageData(0, 0, img.width, img.height).data;
      let sum = 0,
        weight = 0;
      for (let y = 2; y < img.height - 2; y++)
        for (let x = Math.floor(img.width * 0.3); x < img.width * 0.7; x++) {
          const ink = Math.max(0, px[(y * img.width + x) * 4]! - 20);
          sum += ink * (y + 0.5);
          weight += ink;
        }
      return ((sum / weight - img.height / 2) * h) / img.height;
    },
    [png, height] as const,
  );
}

for (const scale of [1, 1.25, 2]) {
  test.describe(`screen scale ${scale}`, () => {
    test.use({ colorScheme: "light", deviceScaleFactor: scale });
    test("button text looks centered: capitals and lowercase balance out", async ({ page }) => {
      await page.goto("/");
      for (const name of ["Small", "Save", "Large"]) {
        const middle = ((await textOffset(page, name, "HHH")) + (await textOffset(page, name, "xxx"))) / 2;
        // Letters snap to whole pixels, so allow just under one.
        expect(Math.abs(middle), `${name}: ${middle.toFixed(2)}px`).toBeLessThan(0.8);
      }
    });
  });
}
