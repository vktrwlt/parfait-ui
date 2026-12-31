// Prints both coverage reports as one table in Markdown, for the page of a run on GitHub.
import { existsSync, readFileSync } from "node:fs";

const rows = [
  ["Unit tests", "unit"],
  ["Component tests", "stories"],
].map(([name, folder]) => {
  const file = `coverage/${folder}/coverage-summary.json`;
  if (!existsSync(file)) return `| ${name} | Didn't finish | | |`;
  const { lines, functions, branches } = JSON.parse(readFileSync(file, "utf8")).total;
  return `| ${name} | ${[lines, functions, branches].map(({ pct }) => `${pct}%`).join(" | ")} |`;
});
console.log(["## Coverage", "", "| Reached by | Lines | Functions | Branches |", "|---|---:|---:|---:|", ...rows].join("\n"));
