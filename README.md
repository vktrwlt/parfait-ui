# Parfait UI

A React design system: vanilla-extract for styling, React Aria Components for behavior, light and dark mode built in.

You need git, [Node](https://nodejs.org) 26 or later, and pnpm, which `npm install --global pnpm@10` installs. The tests open Microsoft Edge.

<!-- template -->
This is a template: a company makes a copy, and then makes it its own. These give you one with a history that starts today, so your release notes don't list our changes, and with your address in place of ours:

```sh
git clone --no-tags <address of this template> acme-ui
cd acme-ui
git checkout --orphan start
git commit -m "chore: start from the template"
git branch -M main
git remote set-url origin <address of your own project>
pnpm bootstrap
```

The last one asks for your names and your main color or brand guide, changes every file, and builds. Then "Make it yours" in Storybook has what is left to decide. `pnpm test:template` does all of this in a copy and runs every check there, so run it after changing the template.

It has the [MIT license](LICENSE): use it, change it and sell what you make of it, as long as its notice stays with the code.

<!-- /template -->
**All documentation is in Storybook**: installing, tokens, spacing, every component, and how to add one. This file only gets you there.

```sh
pnpm install
pnpm storybook
```

Then open http://localhost:6006.

| Folder | What it holds |
|---|---|
| `apps/storybook/guides` | The guide pages, in a folder for each group in the sidebar |
| `apps/storybook/stories` | Stories about several components: whole pages, spacing and themes |
| `apps/storybook/pages` | What a component's docs page looks like |
| `apps/storybook/manifest` | What Storybook's own server tells AI agents |
| `apps/storybook/utils` | What stories share: the Playground, the groups and how wide examples are |
| `apps/storybook/checks` | What checks and photographs the built Storybook |
| `packages/tokens` | Token names and their light and dark values |
| `packages/styles` | CSS layers, theme and component styles (no React) |
| `packages/icons` | Icons: our names and sizes around those of Lucide, which can be swapped |
| `packages/react` | Components. Each has a folder in `src`, with its code, its metadata, its stories, its tests and its examples |
| `packages/react/patterns` | Whole pieces of UI to copy, made of several components |
| `packages/react/docs` | What AI agents read when they build an app. It ships in the package. Made by `pnpm build`, so don't edit it |
| `packages/mcp` | Lookup server that those agents can ask about components, tokens, icons and decisions |
| `packages/lint` | Rules that catch common mistakes and say how to fix them |
| `packages/*/tests` | What checks the whole package. The test of one component or script is beside it |
| `scripts` | Commands and parts of the build, in a folder for each job. `utils` has only what several jobs share |
| `e2e` | Playwright's tests of whole pages |
| `apps/playground` | A separate test app that uses only the built packages |
| `apps/site` | The marketing page. `pnpm site` opens it at http://localhost:4190 |

`CLAUDE.md` is the rule for making or changing anything people see. `pnpm test` runs the unit, story and accessibility tests.
