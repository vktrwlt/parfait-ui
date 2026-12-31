// Part of `pnpm storybook`: checks what is saved, and makes the props, example code and agents' files again.
// The pages import metadata and decisions themselves, so those don't wait for this.
// It compares the files themselves, because Windows also reports a file that was only read. A run always finishes, and
// what is saved meanwhile gets another one. When something is missing or untrue, nothing is made.
import { spawn } from "node:child_process";
import { readdirSync, statSync, watch } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../..", import.meta.url));
const folders = ["packages/react/src", "packages/react/patterns", "packages/tokens/dist"];
const files = ["decisions.json", "groups.json", "guide.md"];

/** Changes when a file is saved, added or removed. */
const state = () =>
  [
    ...folders.flatMap((folder) =>
      readdirSync(join(root, folder), { recursive: true })
        .filter((file) => !/\.(stories|test)\.tsx$/.test(file))
        .map((file) => join(root, folder, file)),
    ),
    ...files.map((file) => join(root, "packages/react", file)),
  ]
    .map((path) => {
      const stats = statSync(path, { throwIfNoEntry: false });
      return stats?.isFile() ? `${path} ${stats.mtimeMs} ${stats.size}` : "";
    })
    .join("\n");

let made = state(),
  running = false,
  timer;

function make() {
  const now = state();
  if (running || now === made) return;
  made = now;
  running = true;
  spawn(process.execPath, [join(root, "scripts/docs/generate-docs.mjs")], { stdio: "inherit" }).on("exit", (code) => {
    if (code) console.error("Nothing is made again until this is fixed.");
    running = false;
    soon();
  });
}
/** An editor can save a file in several steps. */
function soon() {
  clearTimeout(timer);
  timer = setTimeout(make, 100);
}

for (const folder of folders) watch(join(root, folder), { recursive: true }, soon);
watch(join(root, "packages/react"), (_, file) => files.includes(file) && soon());
console.log("Watching the components, metadata, examples, decisions and tokens");
