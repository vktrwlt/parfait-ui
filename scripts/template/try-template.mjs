// pnpm test:template: does what a company does with this template, in a copy, and runs every check there. It takes a few minutes.
//   node scripts/template/try-template.mjs --site       keeps the marketing page
//   node scripts/template/try-template.mjs --guide      starts from a whole brand guide, not one color
//   node scripts/template/try-template.mjs --keep       leaves the copy, and says where it is
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: { site: { type: "boolean" }, guide: { type: "boolean" }, keep: { type: "boolean" }, color: { type: "string", default: "00704a" } },
});
const here = join(dirname(fileURLToPath(import.meta.url)), "../.."),
  copy = mkdtempSync(join(tmpdir(), "template-"));
const files = (root) =>
  execFileSync("git", ["-C", root, "ls-files", "-co", "--exclude-standard", "-z"], { encoding: "utf8", maxBuffer: 1e8 })
    .split("\0")
    .filter((file) => file && existsSync(join(root, file)));
const run = (command) => {
  console.log(`\n> ${command}`);
  if (spawnSync(command, { cwd: copy, shell: true, stdio: "inherit" }).status) throw new Error(`"${command}" went wrong in ${copy}`);
};
const commit = (message) => run(`git add . && git -c user.name=Test -c user.email=test@example.com commit -qm "${message}"`);

for (const file of files(here)) {
  mkdirSync(dirname(join(copy, file)), { recursive: true });
  copyFileSync(join(here, file), join(copy, file));
}
run("git init -q -b main && git config core.longpaths true");
commit("Template");
// Everything a brand guide can have, beside the other files, as people would put it.
if (values.guide)
  writeFileSync(
    join(copy, "brand-guide.json"),
    JSON.stringify(
      {
        default: "acme",
        brands: {
          acme: {
            main: "#0b3d91",
            gray: "#64748b",
            danger: "#d32f2f",
            warning: "#ffb300",
            success: "#2e7d32",
            info: "#0288d1",
            buttons: "quiet-delete",
            fonts: { heading: "Georgia, serif", body: "Inter" },
            headingWeight: 700,
            corners: { control: 4 },
          },
          "acme-kids": { main: "#14b8a6" },
        },
        extra: { sunset: "#ff7a00", sand: "#e8d5b7", forest: "#1b4332" },
      },
      null,
      2,
    ),
  );
run(
  `pnpm bootstrap --name "Acme Design" --package @acme/ui --prefix acme --color ${values.guide ? "brand-guide.json" : values.color} --site ${values.site ? "y" : "n"} --yes`,
);

const left = files(copy).filter(
  (file) => /parfait/i.test(file) || (!file.endsWith(".png") && /parfait|\b(grape|kiwi|blueberry)\b/i.test(readFileSync(join(copy, file), "utf8"))),
);
if (left.length && !values.site) throw new Error(`These still have our names, in ${copy}: ${left.join(", ")}`);
for (const place of ["", "packages/react/", "packages/icons/", "packages/mcp/", "packages/lint/"])
  if (
    !existsSync(join(copy, `${place}LICENSE-template`)) ||
    existsSync(join(copy, `${place}LICENSE`)) ||
    JSON.parse(readFileSync(join(copy, `${place}package.json`), "utf8")).license !== "UNLICENSED"
  )
    throw new Error(`The license is wrong in ${join(copy, place)}`);
for (const name of ["react", "icons", "mcp", "lint"]) {
  const pkg = JSON.parse(readFileSync(join(copy, `packages/${name}/package.json`), "utf8"));
  if (!pkg.private || pkg.publishConfig || existsSync(join(copy, `packages/${name}/CHANGELOG.md`)))
    throw new Error(`packages/${name} could go out to everybody, or has our notes, in ${copy}`);
}
commit("Ours");

// A second brand that looks as different as a brand can.
run("pnpm brand night-shift 1f2937 --buttons black-main");
// And a red one, which only works when another button gives way.
run("pnpm brand chili e2231a --buttons quiet-delete");
const file = join(copy, "packages/tokens/src/brand/night-shift.tokens.json"),
  brand = JSON.parse(readFileSync(file, "utf8"));
const size = (value) => ({ $type: "dimension", $value: value }),
  px = (value) => ({ $type: "dimension", $value: { value, unit: "px" } });
Object.assign(brand, {
  font: { $type: "fontFamily", heading: { $value: ["Georgia", "serif"] } },
  radius: { mark: px(0), item: px(0), control: px(0), surface: px(2) },
  button: { ...brand.button, radius: size("{radius.round}") },
  card: { padding: size("{gap.chapter}") },
});
writeFileSync(file, `${JSON.stringify(brand, null, 2)}\n`);
run("pnpm install --frozen-lockfile");
run("pnpm format:check");
run("pnpm test");
console.log("\nA company can make this its own.");
if (values.keep) console.log(copy);
else rmSync(copy, { recursive: true, force: true });
