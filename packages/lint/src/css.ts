#!/usr/bin/env node
// parfait-css <folder…>: finds where the CSS of an app changes the theme. The lint rules read only code.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { instead, themeChanges } from "./changes.js";

const styles = /\.(css|scss|sass|less|pcss)$/;
const skip = new Set(["node_modules", "dist", "build", "coverage"]);

function filesIn(path: string): string[] {
  if (!statSync(path).isDirectory()) return [path];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? skip.has(entry.name) || entry.name.startsWith(".")
        ? []
        : filesIn(join(path, entry.name))
      : styles.test(entry.name)
        ? [join(path, entry.name)]
        : [],
  );
}

const folders = process.argv.slice(2);
if (!folders.length) {
  console.error("Say which folder: parfait-css src");
  process.exitCode = 2;
} else {
  const files = folders.flatMap(filesIn);
  const found = files.flatMap((file) =>
    themeChanges(readFileSync(file, "utf8"), file.endsWith(".css")).map((change) => ({ file: file.replaceAll("\\", "/"), ...change })),
  );
  for (const { file, line, name } of found) console.error(`${file}:${line}  ${instead(name)}`);
  console.log(`${files.length} CSS ${files.length === 1 ? "file" : "files"}, ${found.length} ${found.length === 1 ? "change" : "changes"} to the theme`);
  if (found.length) process.exitCode = 1;
}
