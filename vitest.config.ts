import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { defineConfig } from "vitest/config";
import storybook from "./apps/storybook/vite.config.ts";
import { coverage } from "./vitest.coverage.ts";

/** When a test counts as stuck. Not a measure of speed: on GitHub they share a small machine with the browsers. */
const testTimeout = 30_000;

export default defineConfig({
  test: {
    coverage,
    projects: [
      // The rules, the metadata, the token files, and what agents read. On the finished packages.
      { test: { testTimeout, name: "tools", include: ["{packages/*/tests,apps/*/tests,scripts}/**/*.test.mjs"] } },
      // What each component does, on its source, so nothing needs a build while you work on one.
      {
        plugins: [vanillaExtractPlugin()],
        resolve: storybook.resolve,
        test: {
          name: "unit",
          testTimeout,
          include: ["packages/react/{src,tests}/**/*.test.tsx"],
          environment: "jsdom",
          // One page for many files: making one for each takes longer than the tests. So a test leaves nothing behind.
          isolate: false,
          restoreMocks: true,
          setupFiles: ["packages/react/tests/setup.ts"],
        },
      },
      // Every story, in a browser.
      "apps/storybook",
    ],
  },
});
