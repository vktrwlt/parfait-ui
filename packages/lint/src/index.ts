import type { ESLint, Linter } from "eslint";
import { noRawColors } from "./no-raw-colors.js";
import { noRestyledComponents } from "./no-restyled-components.js";
import { noThemeChanges } from "./no-theme-changes.js";
import * as native from "./native.js";
import { preferComponents } from "./prefer-components.js";
import { readableTokens } from "./readable-tokens.js";

const plugin = {
  meta: { name: "parfait" },
  rules: {
    "no-raw-colors": noRawColors,
    "no-restyled-components": noRestyledComponents,
    "no-theme-changes": noThemeChanges,
    "prefer-components": preferComponents,
    "readable-tokens": readableTokens,
  },
} satisfies ESLint.Plugin;

/** For an ESLint flat config: `export default [recommended]`. `oxlint.json` has the same for oxlint. The rules warn, so an app with old code can start. */
export const recommended = {
  // By itself, ESLint skips .jsx, .ts and .tsx without a word.
  files: ["**/*.?([cm])[jt]s?(x)"],
  languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  plugins: { parfait: plugin },
  rules: {
    "parfait/no-raw-colors": "warn",
    "parfait/no-restyled-components": "warn",
    "parfait/no-theme-changes": "warn",
    "parfait/prefer-components": "warn",
    "parfait/readable-tokens": "warn",
  },
} satisfies Linter.Config;

export { native };
export default plugin;
