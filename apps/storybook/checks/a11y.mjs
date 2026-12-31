// pnpm a11y [name]: checks every story, or those with this in their name, with the rules of Storybook's
// Accessibility panel. In light and dark, as they are and with what their first button opens.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { availableParallelism } from "node:os";
import { extname, join } from "node:path";
import { chromium } from "@playwright/test";

const dist = "apps/storybook/dist";
const axe = createRequire(import.meta.resolve("@axe-core/playwright")).resolve("axe-core/axe.min.js");
const name = process.argv[2]?.toLowerCase() ?? "";
const stories = Object.values(JSON.parse(readFileSync(join(dist, "index.json"), "utf8")).entries).filter(
  (e) => e.type === "story" && !e.tags.includes("steps") && e.id.includes(name),
);
const types = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".json": "application/json", ".svg": "image/svg+xml" };
const server = createServer((request, response) => {
  try {
    const file = decodeURIComponent(new URL(request.url, "http://x").pathname);
    const body = readFileSync(join(dist, file));
    response
      .setHeader("content-type", types[extname(file)] ?? "application/octet-stream")
      .setHeader("cache-control", "max-age=600")
      .end(body);
  } catch {
    response.writeHead(404).end();
  }
}).listen(0, "127.0.0.1");
await new Promise((ready) => server.once("listening", ready));

// The panel would run the same check at the same time, so it is off here.
const looks = ["theme:light;density:normal;a11y.manual:!true", "theme:dark;density:compact;a11y.manual:!true"];
const found = new Map();
let checks = 0;

async function check(page, id, look, state) {
  // The same as the panel: everything but `region`, since a story isn't a whole page.
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run(
      { include: ["body"], exclude: [".sb-wrapper", "#storybook-docs", "#storybook-highlights-root", "[data-live-announcer]"] },
      { rules: { region: { enabled: false } }, resultTypes: ["violations"] },
    );
    // While its list is open, a combo box hides the rest of the page from screen readers. Tab brings it back
    // before the focus gets there, which a check of one moment can't see.
    const isListOpen = document.querySelector('[role="combobox"][aria-expanded="true"]');
    return result.violations
      .filter((v) => !(isListOpen && v.id === "aria-hidden-focus"))
      .flatMap((v) => v.nodes.map((n) => ({ rule: v.id, what: n.html.slice(0, 160), why: n.failureSummary.split("\n").slice(1).join(" ").trim() })));
  });
  checks++;
  for (const { rule, what, why } of violations) {
    const key = `${id}: ${rule}\n    ${what}\n    ${why}`;
    found.set(key, [...(found.get(key) ?? []), `${look.split(";")[0].slice(6)}, ${state}`]);
  }
}

// As many browsers as the computer can keep up with: with more, a page can take so long that it seems broken.
const browsers = Math.min(6, Math.max(1, Math.floor(availableParallelism() / 2)));

// Each browser takes stories of one look. Changing the story in an open page is much faster than loading
// it again, which only happens after something was opened, so that no story sees what another left behind.
const queues = looks.map((look) => ({ look, ids: stories.map(({ id }) => id), again: new Set() }));
await Promise.all(
  queues.flatMap((queue) =>
    Array.from({ length: browsers }, async () => {
      const browser = await chromium.launch({ channel: "msedge" });
      const context = await browser.newContext({ viewport: { width: 1000, height: 700 }, reducedMotion: "reduce" });
      await context.addInitScript({ path: axe });
      context.setDefaultTimeout(15_000);
      let page;
      for (let id; (id = queue.ids.shift());) {
        try {
          if (page) {
            await page.evaluate(
              (storyId) =>
                new Promise((resolve, reject) => {
                  const channel = window.__STORYBOOK_ADDONS_CHANNEL__;
                  channel.once("storyRendered", resolve);
                  channel.once("storyThrewException", reject);
                  channel.emit("setCurrentStory", { storyId, viewMode: "story" });
                }),
              id,
            );
          } else {
            page = await context.newPage();
            await page.goto(`http://127.0.0.1:${server.address().port}/iframe.html?viewMode=story&id=${id}&globals=${queue.look}`);
          }
          await page.locator("#storybook-root > *").first().waitFor({ state: "attached" });
          await page.waitForTimeout(250);
          await check(page, id, queue.look, "at rest");
          const opener = page.locator('#storybook-root :is(button, [role="button"]):is([aria-expanded="false"], [aria-haspopup]):enabled').first();
          const isOpen = await page.locator('[role="dialog"], [role="alertdialog"]').count();
          if (!isOpen && (await opener.count()) && (await opener.isVisible())) {
            await opener.click();
            await page.waitForTimeout(350);
            await check(page, id, queue.look, "open");
          } else if (!isOpen) continue;
        } catch (error) {
          // Once more, in a new page. Only a story that fails twice is broken, and a problem that was found always counts.
          if (!queue.again.has(id)) {
            queue.again.add(id);
            queue.ids.push(id);
          } else found.set(`${id}: could not be checked\n    ${String(error).split("\n").slice(0, 12).join("\n    ")}`, [queue.look]);
        }
        await page?.close();
        page = undefined;
      }
      await browser.close();
    }),
  ),
);
server.close();

for (const [problem, where] of [...found].sort()) console.log(`${problem}\n    in ${[...new Set(where)].join("; ")}\n`);
console.log(`${stories.length} stories, ${checks} checks, ${found.size} problems`);
process.exit(found.size || !stories.length ? 1 : 0);
