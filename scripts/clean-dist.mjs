// Part of `pnpm build`: deletes built files whose source is gone, so they don't ship and nothing reads them.
// One by one and after the build, because a running Storybook reads the others.
import { existsSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

/** The names of the source files, whatever folder they are in: a component has its own, and what is built from it hasn't. */
const sourcesOf = (folder) =>
  new Set(
    readdirSync(join(folder, "src"), { recursive: true })
      .filter((file) => /^(.+[\\/])?\w+\.tsx?$/.test(file) && !/[\\/]examples[\\/]/.test(file))
      .map((file) => basename(file).replace(/\.tsx?$/, "")),
  );

/**
 * The built files in a package that have no source any more. Those of `tokens` aren't made from TypeScript, and always have the same names.
 * The library deletes its own while it builds, so here it only has to have no file that nothing leads to.
 */
export function leftovers(folder) {
  if (!existsSync(join(folder, "tsconfig.json"))) return [];
  const sources = sourcesOf(folder);
  return readdirSync(join(folder, "dist"), { recursive: true })
    .filter((file) => {
      if (existsSync(join(folder, "dist/types")) || existsSync(join(folder, "dist/esm"))) {
        const [, inside, path] = /^(?:esm|cjs)[\\/](\w+)\.c?js$|^([a-z.-]+?)(?:\.d\.ts|\.c?js|\.css)$/.exec(file) ?? [];
        // The types that two paths share.
        if (path === "shared") return false;
        if (path)
          return !JSON.parse(readFileSync(join(folder, "package.json"), "utf8")).exports[
            path === "index" ? "." : `./${path.replace(/^styles$/, "styles.css")}`
          ];
        if (inside) return !["styles", "tokens", "icons"].includes(inside) && !sources.has(inside);
        const typed = /^types[\\/](.+)\.d\.ts$/.exec(file)?.[1];
        if (typed) return ![".ts", ".tsx"].some((end) => existsSync(join(folder, "src", typed + end)));
        return !/^(esm|cjs|types)$/.test(file);
      }
      const name = /^(.+?)(?:\.d\.ts|\.js)$/.exec(file)?.[1];
      return name && ![".ts", ".tsx"].some((end) => existsSync(join(folder, "src", name + end)));
    })
    .map((file) => join(folder, "dist", file));
}

if (process.argv[1] === fileURLToPath(import.meta.url))
  for (const name of readdirSync("packages"))
    if (existsSync(join("packages", name, "dist"))) for (const file of leftovers(join("packages", name))) rmSync(file);
