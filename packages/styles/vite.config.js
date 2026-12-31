import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    vanillaExtractPlugin({
      // A class name can't have a point, as in `gap_0.5`.
      identifiers: ({ hash, debugId }) => (debugId ? `parfait-${debugId.replaceAll(".", "-")}-${hash}` : `parfait-${hash}`),
    }),
  ],
  build: {
    // A running Storybook reads these files, so they are replaced, never gone for a moment.
    emptyOutDir: false,
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "index", cssFileName: "styles" },
    rollupOptions: { external: [/^@vanilla-extract\//, "@parfait-ui/tokens"] },
    // light-dark() and :has() must reach the browser untouched, so target browsers that have them.
    cssTarget: ["chrome123", "firefox121", "safari17.5"],
  },
});
