import { defineConfig } from "@terrazzo/cli";
import { figmaTokens } from "./figma.mjs";
import { systemTokens } from "./plugin.mjs";

/** Names are camelCase. Only half a step has an underscore, `1_5`, because the format allows no point in a name. */
const isWrong = (id) => !/^space\.\d_5$/.test(id) && !id.split(".").every((part) => /^[a-z\d][a-zA-Z\d]*$/.test(part));

export default defineConfig({
  // Says which files there are, and how a brand, a mode and a density go together.
  tokens: ["./src/tokens.resolver.json"],
  outDir: "./dist/",
  // In the order of the files, which is the order people read them in.
  alphabetize: false,
  plugins: [systemTokens({ prefix: "parfait" }), figmaTokens({ prefix: "parfait" })],
  lint: {
    rules: {
      "core/consistent-naming": ["error", { format: isWrong }],
      "core/valid-color": "error",
      "core/valid-cubic-bezier": "error",
      "core/valid-dimension": "error",
      "core/valid-duration": "error",
      "core/valid-font-family": "error",
      "core/valid-font-weight": "error",
      "core/valid-number": "error",
      "core/valid-shadow": "error",
    },
  },
});
