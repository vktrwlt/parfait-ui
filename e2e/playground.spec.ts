import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { storyId } from "./stories.js";

interface Prop {
  type: string;
}
interface ArgType {
  needs?: Record<string, unknown>;
  tries?: string;
  description?: string;
  control?: { type?: string; disable?: boolean } | false;
  options?: unknown[];
}
const { components } = JSON.parse(readFileSync("packages/react/docs/data.json", "utf8")) as {
  components: { name: string; parts: { name: string; props: Record<string, Prop> }[] }[];
};
const idOf = (name: string) => storyId(`${name.toLowerCase()}--playground`);

/** Props without a control: for tests, or a starting value beside the value itself. Others say why in the story. */
const without = /^(className|default[A-Z].*|inputRef)$/;
const simple = (type: string) => /^(boolean|number|string|")|^\d/.test(type) && !type.includes("=>");

const open = async (page: Page, name: string) => {
  await page.goto(`/iframe.html?viewMode=story&id=${idOf(name)}&globals=a11y.manual:!true`);
  await expect(page.locator("#storybook-root [data-slot]:not([hidden])").first()).toBeVisible();
};
const describe = (page: Page, name: string) =>
  page.evaluate(async (storyId) => {
    const { argTypes } = await (window as any).__STORYBOOK_PREVIEW__.storyStoreValue.loadStory({ storyId });
    return JSON.parse(JSON.stringify(argTypes)) as Record<string, ArgType>;
  }, idOf(name));
/** Does what moving a control does. */
const change = async (page: Page, name: string, args: Record<string, unknown>) => {
  await page.evaluate(([storyId, updatedArgs]) => (window as any).__STORYBOOK_PREVIEW__.channel.emit("updateStoryArgs", { storyId, updatedArgs }), [
    idOf(name),
    args,
  ] as const);
  await page.evaluate(() => new Promise((done) => setTimeout(() => requestAnimationFrame(done), 40)));
};
const drawing = (page: Page) =>
  page.evaluate(() => {
    const copy = document.body.cloneNode(true) as HTMLElement;
    copy.querySelectorAll("script, style, [data-live-announcer]").forEach((el) => el.remove());
    const fields = [...document.querySelectorAll("input")].map((i) => `${i.value}${i.checked}${i.indeterminate}`).join();
    return copy.innerHTML.replace(/react-aria[\w-]+|_r_\w+_|«\w+»/g, "") + fields + (document.activeElement?.tagName ?? "");
  });

test.describe.configure({ mode: "parallel" });
for (const { name, parts } of components)
  test(`${name}'s playground has a control for every prop, and each one works`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on(
      "console",
      (m) => m.type() === "error" && !m.location().url.endsWith("/favicon.ico") && errors.push(`${m.text().slice(0, 300)} ${m.location().url.slice(-60)}`),
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, name);
    const argTypes = await describe(page, name);
    const hasControl = (prop: string) => !!argTypes[prop]?.control && !(argTypes[prop].control as { disable?: boolean }).disable;
    const props = Object.entries(parts[0]!.props);
    expect(
      props.map(([prop]) => prop).filter((prop) => !argTypes[prop]),
      "not in the table",
    ).toEqual([]);
    expect(
      props
        .filter(([prop, { type }]) => simple(type) && !without.test(prop) && !hasControl(prop) && !argTypes[prop]!.description?.includes("No control:"))
        .map(([prop]) => prop),
      "no control",
    ).toEqual([]);

    const dead: string[] = [];
    for (const [prop, { control, options, needs, tries }] of Object.entries(argTypes)) {
      if (!hasControl(prop)) continue;
      const type = (control as { type: string }).type;
      const values = options ?? { boolean: [true, false], text: ["Something else", "2026-12-20", "10:15"], number: [2, 5] }[type];
      if (!values) continue;
      if (needs) await change(page, name, needs);
      const seen = new Set<string>();
      for (const value of values) {
        await change(page, name, { [prop]: value });
        seen.add(await drawing(page));
      }
      expect.soft(errors.splice(0), `errors from ${prop}`).toEqual([]);
      if (seen.size < 2 && !tries) dead.push(prop);
      await page.evaluate((storyId) => (window as any).__STORYBOOK_PREVIEW__.channel.emit("resetStoryArgs", { storyId }), idOf(name));
      await page.waitForTimeout(30);
    }
    expect(dead, "changing these shows nothing: set `needs` or `tries` in the story, so people know how to see it").toEqual([]);
  });

const args = (page: Page, name: string) =>
  page.evaluate((storyId) => {
    const preview = (window as any).__STORYBOOK_PREVIEW__;
    return JSON.parse(JSON.stringify(preview.storyStoreValue.args.get(storyId)));
  }, idOf(name));

test("using a component moves its control, without losing what is typed", async ({ page }) => {
  await open(page, "Field");
  const box = page.getByRole("textbox", { name: "Email" });
  await box.pressSequentially("ana@example.com");
  await expect(box).toHaveValue("ana@example.com");
  await expect.poll(async () => (await args(page, "Field")).value).toBe("ana@example.com");
  // In the middle, the cursor stays where it was.
  await box.press("Home");
  await box.pressSequentially("dear.");
  await expect(box).toHaveValue("dear.ana@example.com");
  await change(page, "Field", { value: "ben@example.com" });
  await expect(box).toHaveValue("ben@example.com");

  await open(page, "Dialog");
  await page.getByRole("button", { name: "Rename project" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect.poll(async () => (await args(page, "Dialog")).isOpen).toBe(true);
  await change(page, "Dialog", { isOpen: false });
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("in Storybook: hints show, own props come first, and controls take typing while something is open", async ({ page }) => {
  await page.goto(`/?path=/story/${idOf("Popover")}`);
  const panel = page.locator(".docblock-argstable");
  await expect(panel.getByText("Shows with isOpen on.").first()).toBeVisible();
  await expect(panel.locator("tbody tr").first()).toContainText("Popover");
  await expect(panel.locator("tbody tr").first()).not.toContainText("Popover.Trigger");
  await page.locator("label:has(#control-isOpen)").click();
  const popover = page.frameLocator("#storybook-preview-iframe").getByRole("dialog");
  await expect(popover).toBeVisible();
  await page.locator("#control-text").click();
  await page.keyboard.press("End");
  await page.keyboard.type(" More");
  await expect(popover).toContainText("More");
  await expect(page.locator("#control-text")).toBeFocused();
});

test("a docs page shows code people can copy, and names every part", async ({ page }) => {
  await page.goto(`/iframe.html?viewMode=docs&id=${storyId("select--docs")}`);
  await page.getByText("Show code").first().click();
  const code = page.locator(".preview").first().locator("pre:visible");
  await expect(code).toContainText('label="Role"');
  await expect(code).not.toContainText("playground");
  await expect(code).not.toContainText("<Select.");
  for (const part of ["Select", "Select.Label", "Select.Option", "Select.Error"])
    await expect(page.getByRole("table", { name: `Props of ${part}`, exact: true })).toBeVisible();
});
