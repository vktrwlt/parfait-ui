// Tries a release and sends nothing: is the sign-in to npm right, which version would come, and what would go in each package?
// Only for a throwaway checkout, such as on GitHub: it takes "private" out of the package.json files, as switching on releases does.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import release from "../../release.config.mjs";

if (!process.env.CI) throw new Error("This changes package.json files, so it only runs on GitHub: Actions, Main, Run workflow");

const run = (command) => {
  console.log(`\n> ${command}`);
  if (spawnSync(command, { shell: true, stdio: "inherit" }).status) process.exitCode = 1;
};
const folders = release.plugins.flatMap((plugin) => (plugin[0] === "@semantic-release/npm" ? [plugin[1].pkgRoot] : []));
for (const folder of folders) {
  const file = `${folder}/package.json`,
    { private: _, ...rest } = JSON.parse(readFileSync(file, "utf8"));
  writeFileSync(file, `${JSON.stringify(rest, null, 2)}\n`);
}
run("pnpm exec semantic-release --dry-run");
for (const folder of folders) run(`npm publish --dry-run --tag try ./${folder}`);
