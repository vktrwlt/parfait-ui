import { expect, test, type Page } from "@playwright/test";

/**
 * The parts of the polish rule in CLAUDE.md that can be measured. Reads the list of stories from
 * Storybook, so new components are covered automatically, along with what their first button opens.
 */
test.use({ reducedMotion: "reduce" });

const show = async (page: Page, id: string, density: string) => {
  await page.goto(`/iframe.html?viewMode=story&id=${id}&globals=density:${density};a11y.manual:!true`);
  // The first one is hidden: it says which theme and density the page has.
  await expect(page.locator("#storybook-root [data-slot]:not([hidden])").first()).toBeVisible();
  // Judge what comes after a loading message, unless loading is what the story shows.
  if (/--loading$|datatable--state$/.test(id)) return;
  await expect(page.locator("#storybook-root").getByText(/^Loading/)).toHaveCount(0);
};

/** Things that are too close together, and motion that ignores the "less motion" setting. */
function findProblems() {
  const near = 4; // The smallest gap on purpose, in compact density.
  const layers = document.querySelectorAll('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]');
  const root = layers[layers.length - 1] ?? document.querySelector("#storybook-root") ?? document.body;
  type Thing = { el: Element; name: string; rects: DOMRect[]; box: boolean };
  const things: Thing[] = [];
  const problems: string[] = [];

  // Every hover effect at once, so a background that only shows then has to keep its distance too.
  const hovered = [...root.querySelectorAll("[data-rac]:not([data-hovered])")]
    // Tabs fade out before they reach these arrows.
    .filter((el) => !el.closest("[data-side][aria-hidden]"));
  for (const el of hovered) el.setAttribute("data-hovered", "true");

  const drawn = (el: Element, pseudo?: string) => {
    const s = getComputedStyle(el, pseudo);
    const clear = (color: string) => color === "transparent" || /, 0\)$|\/ 0\)$/.test(color);
    const sides = ["Top", "Right", "Bottom", "Left"] as const;
    // In the color of what it lies on, it can't be seen. The title of a calendar covers the days that scroll under it that way.
    let under = pseudo ? el : el.parentElement;
    while (under && clear(getComputedStyle(under).backgroundColor)) under = under.parentElement;
    const shows = !clear(s.backgroundColor) && !(under && getComputedStyle(under).backgroundColor === s.backgroundColor);
    return shows || sides.every((d) => parseFloat(s[`border${d}Width`]) > 0 && !clear(s[`border${d}Color`]));
  };
  const hidden = (el: Element) => !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || !!el.closest('[style*="clip"]');

  for (const el of root.querySelectorAll("*")) {
    if (el.closest("svg") || hidden(el)) continue;
    // These lie over code, or over each other, on purpose.
    if (el.closest("[data-slot=code-copy], [data-slot=avatar-group]")) continue;
    for (const pseudo of [undefined, "::before", "::after"])
      if (
        getComputedStyle(el, pseudo)
          .transitionDuration.split(", ")
          .some((d) => parseFloat(d) > 0)
      )
        problems.push(`${el.getAttribute("data-slot") ?? el.tagName} still moves with "less motion" on`);
    // Rows in a table, lines of code and joined buttons touch on purpose. Rows that fill in have a check of their own.
    const row =
      el.matches(
        "thead, tbody, tr, td, th, [role^=menuitem], [role=option], pre > code, [data-slot=button-group] > *, [data-slot=toggle-group] > *, [data-slot=range-day]",
      ) ||
      // With an edge of its own, an item is a card, which never touches another.
      (el.matches("[data-slot=item]:has([data-item-link])") && parseFloat(getComputedStyle(el).borderBottomWidth) === 0);
    const r = el.getBoundingClientRect();
    if (!row && r.width > 16 && r.height > 16 && drawn(el))
      things.push({
        el,
        box: true,
        rects: [r],
        name: `[${el.getAttribute("data-slot") ?? el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 24)}"]`,
      });
    // A hover effect smaller than what is pressed.
    const before = getComputedStyle(el, "::before");
    if (!row && el.hasAttribute("data-hovered") && before.position === "absolute" && drawn(el, "::before")) {
      const [left, top] = [parseFloat(before.left), parseFloat(before.top)];
      things.push({
        el,
        box: true,
        rects: [new DOMRect(r.x + left, r.y + top, parseFloat(before.width), parseFloat(before.height))],
        name: `[the hover effect of ${el.getAttribute("aria-label") ?? el.tagName.toLowerCase()}]`,
      });
    }
    for (const node of el.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE || !node.textContent!.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      // Text cut off with "…" ends where its box does.
      const end = getComputedStyle(el).overflowX === "visible" ? Infinity : r.right;
      const rects = [...range.getClientRects()]
        .map((t) => new DOMRect(t.x, t.y, Math.min(t.width, end - t.x), t.height))
        .filter((t) => t.width > 1 && t.height > 1);
      if (rects.length) things.push({ el, box: false, rects, name: `"${node.textContent!.trim().slice(0, 30)}"` });
    }
  }

  for (const el of hovered) el.removeAttribute("data-hovered");

  // What stays in view while the rest scrolls covers what goes under it, such as the names of the days in a calendar.
  const above = (el: Element, is: (e: Element) => boolean) => {
    for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) if (is(e)) return e;
    return null;
  };
  const stuck = (el: Element) => above(el, (e) => getComputedStyle(e).position === "sticky");
  const goesUnder = (a: Element, b: Element) => stuck(a) !== stuck(b) && !!above(a, (e) => e.scrollTop > 0 && e.contains(b));

  for (const box of things.filter((t) => t.box)) {
    const b = box.rects[0]!;
    for (const other of things) {
      // What surrounds a box is not its neighbour, but text beside it in the same parent is.
      // The ring around a slider's handle lies over its track.
      if (other === box || (other.box && (other.el.contains(box.el) || box.el.closest("[data-slot=slider]")))) continue;
      const inside = box.el.contains(other.el);
      for (const r of other.rects) {
        if (inside) {
          // Scrolled or cut-off text is allowed to reach the edge.
          let cut = getComputedStyle(box.el).overflowX !== "visible";
          for (let e = other.el; e !== box.el && !cut; e = e.parentElement!) cut = getComputedStyle(e).overflowX !== "visible";
          if (!other.box && !cut && Math.min(r.left - b.left, b.right - r.right) < near) problems.push(`${other.name} touches the edge of ${box.name}`);
          continue;
        }
        const across = Math.min(r.right, b.right) - Math.max(r.left, b.left);
        const down = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top);
        // Side by side when they overlap downward, stacked when they overlap across.
        const inline = getComputedStyle(box.el).display === "inline" || box.el.matches("kbd"); // In a sentence, a space is the gap.
        if (!inline && Math.max(across, down) > 1 && Math.min(across, down) > -near + 0.5 && !goesUnder(box.el, other.el))
          problems.push(`${box.name} is ${Math.round(-Math.min(across, down))}px from ${other.name}`);
      }
    }
  }
  return [...new Set(problems)];
}

/** Buttons in a row, fields in a form and the buttons below them that aren't as far apart as the tokens say. */
function findUnevenSpace() {
  const root = document.querySelector("#storybook-root")!;
  const layers = document.querySelectorAll('[role="dialog"], [role="alertdialog"]');
  const field = [
    "field",
    "number-field",
    "search-field",
    "date-picker",
    "time-field",
    "file-field",
    "otp-field",
    "select",
    "multi-select",
    "combo-box",
    "checkbox-group",
    "radio-group",
  ]
    .map((s) => `[data-slot=${s}]`)
    .join();
  const actions = "[data-slot=form-actions], [data-slot=dialog-footer]";
  const problems: string[] = [];
  for (const el of [root, ...layers].flatMap((r) => [...r.querySelectorAll(`[data-slot=button], ${actions}, ${field}`)])) {
    let next = el.nextElementSibling;
    while (next && !next.checkVisibility()) next = next.nextElementSibling;
    if (!next || !el.checkVisibility()) continue;
    const token = (name: string) => parseFloat(getComputedStyle(el).getPropertyValue(`--parfait-gap-${name}`));
    const [a, b, parent] = [el.getBoundingClientRect(), next.getBoundingClientRect(), el.parentElement!];
    const slots = `${el.getAttribute("data-slot")} and ${next.getAttribute("data-slot")}`;
    const report = (gap: number, wanted: number) => problems.push(`${slots} are ${Math.round(gap)}px apart, not ${wanted}px`);
    const isRow = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
    const down = b.top - a.bottom;
    if (el.matches("[data-slot=button]") && next.matches("[data-slot=button]") && isRow) {
      // Joined buttons touch, and buttons at both ends of a row are apart on purpose.
      const apart = getComputedStyle(parent).justifyContent === "space-between" || [el, next].some((e) => /auto/.test((e as HTMLElement).style.margin));
      const gap = b.left >= a.right - 2 ? b.left - a.right : a.left - b.right;
      if (!parent.matches("[data-slot=button-group], [data-slot=toggle-group]") && !apart && Math.abs(gap - token("inline")) > 1) report(gap, token("inline"));
    } else if (el.matches(field) && !isRow) {
      if (next.matches(field) && Math.abs(down - token("fields")) > 1) report(down, token("fields"));
      if (next.matches(`${actions}, [type=submit]`) && down < token("actions") - 1) report(down, token("actions"));
    }
  }
  // Whatever fills in when hovered or picked, or a hovered one melts into the picked one beside it.
  const rows = [root, ...document.querySelectorAll('[role="dialog"], [role="menu"], [role="listbox"]')]
    .flatMap((r) => [
      ...r.querySelectorAll("[role=option], [role^=menuitem], [data-slot=sidebar-item], [data-slot=item]:has([data-item-link]), td > [role=button]"),
    ])
    .filter((el) => el.checkVisibility({ visibilityProperty: true }));
  for (const el of new Set(rows))
    for (const other of new Set(rows)) {
      // A line between two items does the same.
      if (el === other || (el.matches("[data-slot=item]") && [el, other].some((e) => parseFloat(getComputedStyle(e).borderTopWidth) > 0))) continue;
      const [a, b] = [el.getBoundingClientRect(), other.getBoundingClientRect()];
      const across = Math.min(a.right, b.right) - Math.max(a.left, b.left),
        down = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      const wanted = parseFloat(getComputedStyle(el).getPropertyValue("--parfait-gap-rows"));
      if (Math.max(across, down) > 1 && Math.min(across, down) > 0.5 - wanted && Math.min(across, down) < 1)
        problems.push(
          `rows "${el.textContent!.slice(0, 20)}" and "${other.textContent!.slice(0, 20)}" are ${Math.round(-Math.min(across, down))}px apart, not ${wanted}px`,
        );
    }
  return [...new Set(problems)];
}

/** Presses Tab through the story, and lists what shows no focus ring. */
async function findMissingRings(page: Page) {
  const missing: string[] = [];
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    const result = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || !document.querySelector("#storybook-root")!.contains(el)) return null;
      // A checkbox's real input is hidden; the ring is on its drawing.
      const seen = [el, ...(el.closest("label")?.querySelectorAll("*") ?? [])];
      // An input beside buttons is bare; the ring is on the frame around them.
      for (let e = el.parentElement; e && e.id !== "storybook-root"; e = e.parentElement) seen.push(e);
      // The input for a code lies unseen over its boxes; the ring is on the next one to fill.
      seen.push(...(el.parentElement?.querySelectorAll("[data-active]") ?? []));
      const ring = seen.some((e) => {
        const s = getComputedStyle(e);
        return s.outlineStyle === "solid" && parseFloat(s.outlineWidth) >= 2;
      });
      return ring ? "" : `${el.getAttribute("data-slot") ?? el.tagName} "${(el.textContent ?? "").slice(0, 24)}" shows no focus ring`;
    });
    if (result === null) break;
    if (result) missing.push(result);
  }
  return missing;
}

const parts = 12; // Run side by side, to be quick.
for (const density of ["compact", "normal", "comfortable"] as const)
  for (let part = 0; part < parts; part++)
    test(`every story keeps its parts apart (${density}, ${part + 1} of ${parts})`, async ({ page, request }) => {
      test.setTimeout(60_000);
      const { entries } = await (await request.get("/index.json")).json();
      const stories = (Object.values(entries) as { id: string; type: string; tags: string[] }[])
        .filter((e) => e.type === "story" && !e.tags.includes("steps"))
        .filter((_, i) => i % parts === part);
      const found: string[] = [];
      let opened = 0;
      for (const { id } of stories) {
        await show(page, id, density);
        found.push(...(await page.evaluate(findProblems)).map((p) => `${id}: ${p}`));
        found.push(...(await page.evaluate(findUnevenSpace)).map((p) => `${id}: ${p}`));
        if (density === "normal") found.push(...(await findMissingRings(page)).map((p) => `${id}: ${p}`));
        const opener = page.locator('#storybook-root button[aria-expanded="false"]:enabled').first();
        if (await opener.count()) {
          const inPlace = /^(disclosure-title|sidebar-toggle)$/.test((await opener.getAttribute("data-slot")) ?? "");
          await opener.click();
          // Most open something over the page. A Disclosure and a Sidebar open in place.
          if (!inPlace) await page.locator('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]').first().waitFor({ timeout: 5000 });
          opened++;
          found.push(...(await page.evaluate(findProblems)).map((p) => `${id}, opened: ${p}`));
          found.push(...(await page.evaluate(findUnevenSpace)).map((p) => `${id}, opened: ${p}`));
        }
      }
      expect(found).toEqual([]);
      expect(opened, "dialogs, menus and lists that were opened").toBeGreaterThan(2);
    });

test.describe("these checks catch", () => {
  const problems = async (page: Page, id: string, css: string) => {
    await show(page, id, "normal");
    await page.addStyleTag({ content: css });
    return (await page.evaluate(findProblems)).join("\n");
  };
  test("uneven space between fields, and between buttons", async ({ page }) => {
    await show(page, "inputs-form--sections", "normal");
    expect(await page.evaluate(findUnevenSpace)).toEqual([]);
    await page.addStyleTag({ content: '[data-slot="fieldset"] { gap: 12px !important; } [data-slot="form-actions"] { gap: 20px !important; }' });
    const found = (await page.evaluate(findUnevenSpace)).join("\n");
    expect(found).toContain("button and button are 20px apart, not 8px");
    await show(page, "inputs-form--short", "normal");
    await page.addStyleTag({ content: '[data-slot="form"] { gap: 12px !important; }' });
    expect((await page.evaluate(findUnevenSpace)).join("\n")).toContain("field and field are 12px apart, not 24px");
  });
  test("a button stuck to the text above it", async ({ page }) => {
    const css = '[data-slot="alert"] * { gap: 0 !important; margin-top: 0 !important; }';
    expect(await problems(page, "patterns--page", css)).toMatch(/"Try again"\] is \dpx from "Check your connection/);
  });
  test("a hover effect that covers the text beside it", async ({ page }) => {
    expect(await problems(page, "data-display-taggroup--content", '[data-slot="tag"] button::before { inset: 0 !important; }')).toMatch(
      /hover effect of .+ is -?\dpx from "/,
    );
  });
  test("cards that touch", async ({ page }) => {
    expect(await problems(page, "layout-grid--per-screen", '[data-slot="grid"] { gap: 0 !important; }')).toContain("is 0px from [card");
  });
  test("pressable rows that touch without a line", async ({ page }) => {
    await show(page, "data-display-item--pressable-list", "normal");
    expect(await page.evaluate(findUnevenSpace)).toEqual([]);
    await page.addStyleTag({ content: '[data-slot="item"] { border: 0 !important; }' });
    expect((await page.evaluate(findUnevenSpace)).join("\n")).toMatch(/rows "Budget.+ are 0px apart, not 4px/);
  });
  test("pressable cards that touch", async ({ page }) => {
    expect(await problems(page, "data-display-item--links", '[data-slot="stack"] { gap: 0 !important; }')).toContain("is 0px from [item");
  });
  test("text at the edge of its box", async ({ page }) => {
    expect(await problems(page, "data-display-badge--all-tones", '[data-slot="badge"] { padding: 0 !important; }')).toContain("touches the edge");
  });
  test("motion that ignores the setting", async ({ page }) => {
    expect(await problems(page, "inputs-button--primary", '[data-slot="button"] { transition: opacity 1s !important; }')).toContain("still moves");
  });
  test("a missing focus ring", async ({ page }) => {
    await show(page, "inputs-button--primary", "normal");
    await page.addStyleTag({ content: '[data-slot="button"] { outline: none !important; }' });
    expect((await findMissingRings(page)).join()).toContain("shows no focus ring");
  });
});
