import { defineConfig } from "rolldown";

export default defineConfig({
  // The rules read our tokens, which aren't published, so those go in the package: in changes.js, which the other two use.
  input: ["src/index.ts", "src/css.ts", "src/changes.ts"],
  preserveEntrySignatures: "allow-extension",
  platform: "node",
  transform: { target: "es2022" },
  output: { dir: "dist", format: "es", cleanDir: true },
});
