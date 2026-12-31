// pnpm photos <name>: photographs a component's stories in both modes and all three densities, with
// what their first button opens, so a person or an agent can look at them side by side.
import { createServer } from "node:http";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { extname, join } from "node:path";
import { chromium } from "@playwright/test";

const dist = "apps/storybook/dist";
const out = "test-results/photos";
const name = process.argv[2]?.toLowerCase();
const stories = Object.values(JSON.parse(readFileSync(join(dist, "index.json"), "utf8")).entries).filter(
  (e) => e.type === "story" && !e.tags.includes("steps"),
);
const chosen = stories.filter(({ id }) => name && id.includes(name));
if (!chosen.length) {
  console.error(`Give part of a story's name: ${[...new Set(stories.map((s) => s.id.split("--")[0]))].join(", ")}`);
  process.exit(1);
}
const types = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".json": "application/json", ".svg": "image/svg+xml" };
const server = createServer((request, response) => {
  const file = decodeURIComponent(new URL(request.url, "http://x").pathname);
  try {
    const body = readFileSync(join(dist, file));
    response.setHeader("content-type", types[extname(file)] ?? "application/octet-stream").end(body);
  } catch {
    response.writeHead(404).end();
  }
}).listen(0, "127.0.0.1");
await new Promise((ready) => server.once("listening", ready));

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const queue = [...chosen];
await Promise.all(
  [0, 1, 2, 3].map(async () => {
    for (let story; (story = queue.shift());) {
      const shots = [];
      for (const theme of ["light", "dark"])
        for (const density of ["compact", "normal", "comfortable"]) {
          const page = await browser.newPage({ viewport: { width: 560, height: 460 }, reducedMotion: "reduce" });
          await page.goto(`http://127.0.0.1:${server.address().port}/iframe.html?viewMode=story&id=${story.id}&globals=theme:${theme};density:${density}`);
          await page.locator("#storybook-root [data-slot]:not([hidden])").first().waitFor();
          if (!/--loading$|datatable--state$/.test(story.id))
            await page
              .locator("#storybook-root")
              .getByText(/^Loading/)
              .waitFor({ state: "detached" });
          const opener = page.locator('#storybook-root button[aria-expanded="false"]:enabled').first();
          if (await opener.count()) await opener.click();
          await page.waitForTimeout(300);
          shots.push([`${theme}, ${density}`, (await page.screenshot({ fullPage: true })).toString("base64")]);
          await page.close();
        }
      const sheet = await browser.newPage({ viewport: { width: 1710, height: 500 } });
      await sheet.setContent(
        `<body style="margin:6px;background:#888;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font:13px sans-serif">${shots
          .map(([label, data]) => `<figure style="margin:0"><figcaption>${label}</figcaption><img width="100%" src="data:image/png;base64,${data}"></figure>`)
          .join("")}`,
      );
      await sheet.screenshot({ path: `${out}/${story.id}.png`, fullPage: true });
      await sheet.close();
      console.log(`${out}/${story.id}.png`);
    }
  }),
);
await browser.close();
server.close();
