import { defineConfig } from "@playwright/test";

/** Tests that run on Storybook. The others run on the playground. */
const storybook = [
  "aria.spec.ts",
  "popups.spec.ts",
  "docs.spec.ts",
  "playground.spec.ts",
  "storybook.spec.ts",
  "patterns.spec.ts",
  "components.spec.ts",
  "density.spec.ts",
  "polish.spec.ts",
  "controls.spec.ts",
  "more.spec.ts",
];

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.spec.ts",
  timeout: 15_000,
  fullyParallel: true,
  workers: 4,
  reporter: "list",
  // Uses the Edge already on Windows, so there is no browser to download.
  use: { channel: "msedge" },
  // Built: Vite rewrites light-dark() for older browsers. Dev: the browser gets it untouched.
  projects: [
    { name: "built", testIgnore: storybook, use: { baseURL: "http://localhost:4181" } },
    { name: "dev", testIgnore: ["visual.spec.ts", ...storybook], use: { baseURL: "http://localhost:4180" } },
    { name: "storybook", testMatch: storybook, use: { baseURL: "http://localhost:6007" } },
  ],
  webServer: [
    { command: "pnpm --filter storybook-app run preview", url: "http://localhost:6007/index.json" },
    { command: "pnpm --filter playground run preview", url: "http://localhost:4181" },
    // Vite allows one dev server per project, so share one that is already open.
    { command: "pnpm --filter playground run dev", url: "http://localhost:4180", reuseExistingServer: true },
  ],
});
