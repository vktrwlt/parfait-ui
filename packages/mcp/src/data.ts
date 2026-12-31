import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import type { Data } from "./types.js";

const FORMAT = 8;

/**
 * Prefers the docs inside the project's installed `@parfait-ui/react`, so answers match the version in
 * use. Falls back to the copy bundled with this server.
 */
export function loadData(projectDir = process.cwd()): { data: Data; source: "installed" | "bundled" } {
  try {
    const file = createRequire(join(projectDir, "package.json")).resolve("@parfait-ui/react/docs/data.json");
    const data = JSON.parse(readFileSync(file, "utf8")) as Data;
    if (data.format === FORMAT) return { data, source: "installed" };
  } catch {
    // Not installed here, or an unreadable copy: use ours.
  }
  const bundled = readFileSync(new URL("../data.json", import.meta.url), "utf8");
  return { data: JSON.parse(bundled) as Data, source: "bundled" };
}
