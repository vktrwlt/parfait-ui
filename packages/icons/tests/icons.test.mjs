// The icons, on the finished package.
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { rolldown } from "rolldown";
import { test } from "vitest";
import * as icons from "../dist/esm/index.js";

const list = [...readFileSync("packages/icons/src/index.ts", "utf8").matchAll(/const (Icon\w+) = .*?icon\((\w+)\)/g)].map(([, name, drawing]) => ({
  name,
  drawing,
}));
const draw = (name, props) => renderToStaticMarkup(h(icons[name], props));
const folder = "packages/icons/";

/** What an app that has this code would load, without React. */
async function bundled(code) {
  // Storybook has every package, so there an import finds them as in an app.
  const place = mkdtempSync("apps/storybook/.try-");
  try {
    writeFileSync(join(place, "app.js"), code);
    const bundle = await rolldown({ input: join(place, "app.js"), external: /^react(\/|$)/, logLevel: "silent" });
    const { output } = await bundle.generate({ format: "es", minify: true });
    return output.map((chunk) => chunk.code ?? "").join("");
  } finally {
    rmSync(place, { recursive: true, force: true });
  }
}

test("the package has the icons of the list, and nothing else", () => {
  assert.deepEqual(Object.keys(icons).sort(), list.map(({ name }) => name).sort());
});

test("an app loads only the icons it names", async () => {
  const one = await bundled('import { IconStar } from "@parfait-ui/icons"; console.log(IconStar);');
  assert.match(one, /"star"|`star`/);
  assert.doesNotMatch(one, /["`](calendar|bell|trash|search)["`]/);
  assert.ok(one.length < 8000, `one icon takes ${one.length} characters`);
});

test("an app that uses one component loads only the icons that component draws", async () => {
  const code = await bundled('import { Checkbox } from "@parfait-ui/react"; console.log(Checkbox);');
  assert.match(code, /["`]check["`]/);
  assert.doesNotMatch(code, /["`](calendar|star|search)["`]/);
});

test("older tools can load them too", () => {
  const require = createRequire(new URL("../../react/package.json", import.meta.url));
  assert.equal(typeof require("@parfait-ui/icons").IconBell, "function");
});

test("only one file knows the set behind the names", () => {
  const all = ["packages/react/src", "packages/react/patterns", "packages/icons/src", "apps/storybook/stories", "apps/storybook/pages", "apps/site/src"]
    .filter((place) => existsSync(place))
    .flatMap((place) =>
      readdirSync(place, { recursive: true })
        .filter((file) => /\.tsx?$/.test(file))
        .map((file) => `${place}/${file}`.replaceAll("\\", "/")),
    );
  assert.deepEqual(
    all.filter((file) => /from "lucide/.test(readFileSync(file, "utf8"))),
    ["packages/icons/src/index.ts"],
  );
});

test("an icon is silent, until it has a name of its own", () => {
  assert.match(draw("IconBell"), /^<svg[^>]* aria-hidden="true"/);
  const named = draw("IconBell", { "aria-label": "New messages" });
  assert.match(named, /role="img"[^>]*aria-label="New messages"/);
  assert.doesNotMatch(named, /aria-hidden/);
});

test("the sizes follow the density, and exist among the tokens", () => {
  const css = readFileSync("packages/react/dist/styles.css", "utf8");
  for (const size of ["sm", "md", "lg", "xl"]) {
    const [, name] = /width:var\((--[\w-]+), [\d.]+rem\)/.exec(draw("IconBell", { size }));
    assert.ok(css.includes(`${name}:`), name);
  }
  assert.match(draw("IconBell"), /width="1em" height="1em"/);
});

test("the guide names every icon that components draw", () => {
  const src = "packages/react/src/",
    code = readdirSync(src, { recursive: true })
      .filter((file) => /\.tsx?$/.test(file) && !/[\\/]examples[\\/]|\.(stories|test)\.tsx$/.test(file))
      .map((file) => readFileSync(src + file, "utf8"))
      .join("\n");
  const drawn = new Set(
    [...code.matchAll(/import \{([^}]+)\} from "@parfait-ui\/icons"/g)].flatMap(([, names]) =>
      names
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean),
    ),
  );
  const [, said] = /so keep their names: (.+?)\. /.exec(readFileSync("apps/storybook/guides/foundations/Icons.mdx", "utf8"));
  assert.deepEqual([...said.matchAll(/\bIcon\w+/g)].map(([name]) => name).sort(), [...drawn].sort());
});

test("the components install the same version of the set as the icons do", () => {
  const [ours, theirs] = ["icons", "react"].map((name) => JSON.parse(readFileSync(`packages/${name}/package.json`, "utf8")).dependencies["lucide-react"]);
  assert.ok(ours);
  assert.equal(ours, theirs);
});
