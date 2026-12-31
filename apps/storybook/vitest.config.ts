import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig, mergeConfig } from "vitest/config";
import { coverage } from "../../vitest.coverage.ts";
import storybook from "./vite.config.ts";

/** Opens every story in a browser, and checks that it draws and is accessible. */
export default mergeConfig(
  storybook,
  defineConfig({
    plugins: [storybookTest({ configDir: fileURLToPath(new URL(".storybook", import.meta.url)), storybookScript: "pnpm storybook" })],
    // Found only once a story uses them, which would start the tests over.
    optimizeDeps: { include: ["@vanilla-extract/recipes/createRuntimeFn", "@vanilla-extract/sprinkles/createRuntimeSprinkles"] },
    test: {
      name: "stories",
      coverage,
      browser: {
        enabled: true,
        headless: true,
        // The Edge already on Windows, so there is no browser to download.
        // With scrollbars, as people have them. Playwright hides them, and what they push aside.
        provider: playwright({ launchOptions: { channel: "msedge", ignoreDefaultArgs: ["--hide-scrollbars"] } }),
        instances: [{ browser: "chromium" }],
      },
    },
  }),
);
