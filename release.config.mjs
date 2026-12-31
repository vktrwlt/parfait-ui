// Makes the version, its notes and the packages from the commits on main. "Governance/Releases" in Storybook says how.
import { execSync } from "node:child_process";

// All get the same number and the same notes, so an app never has to find out which fit together.
// `tokens` and `styles` are only used in here: what apps need of them is inside these.
const folders = ["packages/react", "packages/icons", "packages/mcp", "packages/lint"];

// The docs in the first name its version, so it is built once that is known. npm packs it after this.
const build = { prepare: () => void execSync("pnpm build", { stdio: "inherit" }) };

export default {
  // What is merged to "next" becomes a release candidate, such as 2.0.0-rc.1, installed with @next.
  branches: ["main", { name: "next", channel: "next", prerelease: "rc" }],
  plugins: [
    // These rules know "feat!:". The standard ones ignore it, so a major would never come.
    ["@semantic-release/commit-analyzer", { preset: "conventionalcommits" }],
    ["@semantic-release/release-notes-generator", { preset: "conventionalcommits" }],
    ...folders.flatMap((folder) => [
      ["@semantic-release/changelog", { changelogFile: `${folder}/CHANGELOG.md` }],
      ["@semantic-release/npm", { pkgRoot: folder }],
    ]),
    build,
    // Saves the new version and its notes on the branch. "[skip ci]" keeps that from starting the checks again.
    [
      "@semantic-release/git",
      {
        assets: folders.flatMap((folder) => [`${folder}/CHANGELOG.md`, `${folder}/package.json`]),
        message: "chore(release): ${nextRelease.version} [skip ci]",
      },
    ],
    // No comments on the pull requests in a release: their authors know.
    ["@semantic-release/github", { successComment: false, failComment: false }],
  ],
};
