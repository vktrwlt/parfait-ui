# For AI agents

**This folder is the design system itself.** This file is for changing it.

- **The rule for making or changing a component:** [CLAUDE.md](CLAUDE.md). It is for every agent, not only Claude. Read it first.
- **Where things are:** the table in [README.md](README.md). A component has everything in its own folder in [packages/react/src](packages/react/src): `Button/Button.metadata.ts` says when to use it, and its code, stories, tests and `examples` are beside that. [groups.json](packages/react/groups.json) lists them all.
- **Why it is as it is:** [decisions.json](packages/react/decisions.json). Read it before changing how something works.
- **What is right when two things differ:** the code and its types, then `packages/tokens/src`, then the metadata and `decisions.json`. Everything else is made from those. [This guide](apps/storybook/guides/getting-started/ForAgents.mdx) has the reasons, and what every file is for.
- `pnpm build` makes `packages/react/docs`, which apps get in the package. Never edit it. `pnpm test` runs the unit, story and accessibility tests.
- **While Storybook runs** (`pnpm storybook`), its MCP server looks up components and runs stories as tests. [.mcp.json](.mcp.json) connects to it.

**Building an app with it instead?** Read `node_modules/@parfait-ui/react/docs/llms.txt` in that app. For an app in this folder, such as `apps/playground`, run `pnpm build` and read `packages/react/docs/llms.txt`.
