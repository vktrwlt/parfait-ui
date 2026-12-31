// Makes the one package that apps install. Our styles and tokens go in it, and what it depends on stays outside.
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "rolldown";
import { dts } from "rolldown-plugin-dts";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const external = new RegExp(`^(${Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies }).join("|")})(/.+)?$`);
const kebab = (name) => name.replace(/(?<=[a-z\d])(?=[A-Z])/g, "-").toLowerCase();

/**
 * Every component also has a path of its own, such as `@parfait-ui/react/date-picker`, so an app can load it without the rest.
 * What each gives is read from `index.ts`, so the inside of a component stays private there too.
 */
const paths = {};
const lines = [...readFileSync("src/index.ts", "utf8").matchAll(/export (type )?\{([^}]+)\} from "\.\/(?:\w+\/)?(\w+)\.js";/g)].map(
  ([, isType, names, file]) => ({
    file,
    names: names
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean)
      .map((name) => ({ name: name.replace(/^type /, ""), isType: !!isType || name.startsWith("type ") })),
  }),
);
for (const { file, names } of lines) {
  const values = names.filter((n) => !n.isType).map((n) => n.name);
  const types = lines
    .filter((line) => line.file === file || line.file === `${file}Parts`)
    .flatMap((line) => line.names.filter((n) => n.isType).map((n) => n.name));
  // A function such as `toast` goes with the component of its file.
  for (const name of values.filter((n) => /^[A-Z]/.test(n))) paths[kebab(name)] = { file, types, values: [name, ...values.filter((n) => /^[a-z]/.test(n))] };
}

/** Tokens that an app adds. They have a path of their own, for they are no component. */
const own = { tokens: "ownTokens" };

const files = new Set([
  "index.d.ts",
  "shared.d.ts",
  "styles.css",
  "styles.css.d.ts",
  ...[...Object.keys(own), ...Object.keys(paths)].flatMap((path) => [`${path}.js`, `${path}.cjs`, `${path}.d.ts`]),
]);
const write = (file, text) => writeFileSync(join("dist", file), text);

/** The stylesheet, the paths of the components, and `exports` in package.json. */
const rest = {
  name: "rest",
  writeBundle(output, bundle) {
    for (const file of Object.keys(bundle)) files.add(`${basename(output.dir)}/${file}`);
    if (output.format !== "cjs") return;
    // What an earlier build left goes first: to Windows, "Alert.js" and "alert.js" are one file. One by one, so an app that is running keeps the rest.
    for (const entry of readdirSync("dist", { recursive: true, withFileTypes: true })) {
      const file = join(entry.parentPath, entry.name)
        .replaceAll("\\", "/")
        .replace(/^dist\//, "");
      if (entry.isFile() && !files.has(file)) rmSync(join("dist", file));
    }
    write("styles.css", readFileSync(fileURLToPath(import.meta.resolve("@parfait-ui/styles/styles.css")), "utf8"));
    write("styles.css.d.ts", "export {};\n");
    const exports = {
      ".": { types: "./dist/index.d.ts", import: "./dist/esm/index.js", require: "./dist/cjs/index.cjs" },
      "./styles.css": { types: "./dist/styles.css.d.ts", default: "./dist/styles.css" },
      "./docs/*": "./docs/*",
    };
    for (const [path, { file, types, values }] of Object.entries(paths).sort(([a], [b]) => (a < b ? -1 : 1))) {
      write(`${path}.js`, `export { ${values.join(", ")} } from "./esm/${file}.js";\n`);
      write(`${path}.cjs`, `const all = require("./cjs/${file}.cjs");\n${values.map((name) => `exports.${name} = all.${name};\n`).join("")}`);
      write(`${path}.d.ts`, `export { ${[...values, ...types.map((name) => `type ${name}`)].join(", ")} } from "./index.js";\n`);
      exports[`./${path}`] = { types: `./dist/${path}.d.ts`, import: `./dist/${path}.js`, require: `./dist/${path}.cjs` };
    }
    for (const [path, file] of Object.entries(own)) {
      write(`${path}.js`, `export * from "./esm/${file}.js";\n`);
      write(`${path}.cjs`, `module.exports = require("./cjs/${file}.cjs");\n`);
      exports[`./${path}`] = { types: `./dist/${path}.d.ts`, import: `./dist/${path}.js`, require: `./dist/${path}.cjs` };
    }
    if (JSON.stringify(exports) !== JSON.stringify(pkg.exports)) writeFileSync("package.json", JSON.stringify({ ...pkg, exports }, null, 2) + "\n");
  },
};

/** A file for each component, so an app takes only those it uses, and "use client" stays on the ones that need it. */
const output = (format, dir, end) => ({
  dir: `dist/${dir}`,
  format,
  preserveModules: true,
  entryFileNames: ({ facadeModuleId }) =>
    `${/[\\/](styles|tokens|icons)[\\/]dist[\\/](?:esm[\\/])?index\.js$/.exec(facadeModuleId)?.[1] ?? basename(facadeModuleId).replace(/\.\w+$/, "")}${end}`,
});

export default defineConfig([
  {
    input: { index: "src/index.ts", ...Object.fromEntries(Object.entries(own).map(([path, file]) => [path, `src/${file}.tsx`])) },
    external,
    plugins: [dts({ dtsOnly: true })],
    output: { dir: "dist", format: "es", chunkFileNames: "shared.d.ts" },
  },
  {
    input: ["src/index.ts", ...Object.values(own).map((file) => `src/${file}.tsx`)],
    external,
    plugins: [rest],
    logLevel: "warn",
    // It does keep them, because each file stays a file. A test checks it.
    onwarn: (warning, warn) => warning.code !== "MODULE_LEVEL_DIRECTIVE" && warn(warning),
    transform: { target: "es2022" },
    output: [output("es", "esm", ".js"), output("cjs", "cjs", ".cjs")],
  },
]);
