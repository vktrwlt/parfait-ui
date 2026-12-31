// The package that apps install, as it is after the build.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { test } from "vitest";
import * as esm from "../dist/esm/index.js";

const require = createRequire(import.meta.url);
// Here and not in a test, because loading everything takes a moment.
const cjs = require("../dist/cjs/index.cjs");
const folder = new URL("../", import.meta.url);
const { dependencies, peerDependencies, exports } = JSON.parse(readFileSync(new URL("package.json", folder)));
const data = JSON.parse(readFileSync(new URL("docs/data.json", folder)));
const files = readdirSync(new URL("dist/", folder), { recursive: true })
  .map((file) => file.replaceAll("\\", "/"))
  .filter((file) => /\.(c?js|d\.ts)$/.test(file));

test("the library brings everything it needs", () => {
  const brings = Object.keys({ ...dependencies, ...peerDependencies });
  assert.deepEqual(
    brings.filter((name) => name.startsWith("@parfait-ui/")),
    [],
    "an app can't install the other packages",
  );
  for (const file of files)
    for (const [, name] of readFileSync(new URL(`dist/${file}`, folder), "utf8").matchAll(
      /(?:^import |^(?:import|export|\}) .*?from |= require\()["']([^.'"][^'"]*)["']/gm,
    ))
      assert.ok(brings.includes(/^(@[^/]+\/)?[^/]+/.exec(name)[0]), `${file} needs ${name}, which isn't in the dependencies`);
});

test("only what needs the browser says so to a server", () => {
  const sources = new Map(
    readdirSync(new URL("src/", folder), { recursive: true })
      .map((file) => file.replaceAll("\\", "/"))
      .filter((file) => /\/?\w+\.tsx$/.test(file) && !/[\\/]examples[\\/]|\.(stories|test)\.tsx$/.test(file))
      .map((file) => [file.replace(/^.*\/|\.tsx$/g, ""), file]),
  );
  let count = 0;
  const isClient = (path) => readFileSync(new URL(path, folder), "utf8").startsWith('"use client"');
  for (const [, dir, name, end] of files.map((file) => /^(esm|cjs)\/(\w+)\.(c?js)$/.exec(file)).filter(Boolean))
    if (sources.has(name) && ++count)
      assert.equal(isClient(`dist/${dir}/${name}.${end}`), isClient(`src/${sources.get(name)}`), `${dir}/${name}: "use client"`);
  assert.ok(count > 100, `only ${count} looked at`);
});

test("each component has a path of its own, which gives the same one as the whole library", async () => {
  for (const { name } of data.components) {
    const path = exports[`./${name.replace(/(?<=[a-z\d])(?=[A-Z])/g, "-").toLowerCase()}`];
    assert.ok(path, `${name} has no path of its own`);
    assert.equal((await import(new URL(path.import, folder)))[name], esm[name]);
    assert.equal(require(fileURLToPath(new URL(path.require, folder)))[name], cjs[name]);
    assert.ok(existsSync(new URL(path.types, folder)));
  }
});
