import { defineConfig } from "rolldown";

const shared = { input: "src/index.ts", external: /^(react|lucide-react)(\/|$)/, transform: { target: "es2022" } };
export default defineConfig([
  { ...shared, output: { file: "dist/esm/index.js", format: "es" } },
  { ...shared, output: { file: "dist/cjs/index.cjs", format: "cjs" } },
]);
