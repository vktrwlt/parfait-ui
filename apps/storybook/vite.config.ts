// Storybook runs on the package source, so edits show up live without a rebuild.
// (The playground does the opposite: it checks the finished packages.)
import { fileURLToPath } from "node:url";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const packages = fileURLToPath(new URL("../../packages", import.meta.url)).replaceAll("\\", "/");

export default defineConfig({
  plugins: [react(), vanillaExtractPlugin()],
  resolve: {
    alias: [
      { find: "@parfait-ui/react/tokens", replacement: `${packages}/react/src/ownTokens.tsx` },
      { find: /^@parfait-ui\/react$/, replacement: `${packages}/react/src/index.ts` },
      { find: /^@parfait-ui\/styles$/, replacement: `${packages}/styles/src/index.ts` },
      // Terrazzo makes these again when a token file changes.
      { find: /^@parfait-ui\/tokens$/, replacement: `${packages}/tokens/dist/index.js` },
    ],
  },
});
