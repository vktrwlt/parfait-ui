import { existsSync } from "node:fs";
import type { StorybookConfig } from "@storybook/react-vite";
import type { Indexer, PresetValue, Manifests } from "storybook/internal/types";
import remarkGfm from "remark-gfm";
import { manifests } from "../manifest/manifest.ts";

/**
 * The stories of a component are in its own folder, and the name of a file says who it is for:
 * `Button.stories.tsx` is what the sidebar has.
 * `Button.doc.stories.tsx` stays out of the sidebar. It is for the docs page, and keeps its own address for tests.
 * Those with the tag `alone` do show there: a page may have only one of them, so they can't be grouped.
 * Storybook puts files with the same title on one docs page, so that page shows both.
 * `Tabs.steps.stories.tsx` clicks and types to test what needs a real browser. Nobody else has a use for it.
 * Agents get the examples one by one, so for them the file beside a `.doc` one is left out.
 */
const sortStories = (indexers: Indexer[] = []): Indexer[] =>
  indexers.map((indexer) => ({
    ...indexer,
    createIndex: async (file, options) => {
      const entries = await indexer.createIndex(file, options);
      const add = (...added: string[]) =>
        entries.map((entry) => ({ ...entry, metaTags: entry.metaTags ?? [], tags: [...(entry.tags ?? []), ...(entry.tags?.includes("alone") ? [] : added)] }));
      if (/\.steps\.stories\./.test(file)) return add("steps", "!dev", "!autodocs", "!manifest");
      if (/\.doc\.stories\./.test(file)) return add("!dev");
      return existsSync(file.replace(".stories.", ".doc.stories.")) ? add("!manifest") : entries;
    },
  }));

export default {
  experimental_indexers: sortStories,
  experimental_manifests: manifests,
  stories: ["../guides/**/*.mdx", "../stories/*.stories.tsx", "../../../packages/react/src/**/*.stories.tsx"],
  addons: [
    { name: "@storybook/addon-docs", options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } },
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "@storybook/addon-mcp",
  ],
  // The guides, then groups, components and stories from A to Z, with each component's docs page and Playground first.
  storySorts: [
    {
      method: "alphabetical",
      includeNames: true,
      order: [
        "Getting started",
        ["Introduction", "Make it yours", "Installation", "Components", "Design with the system", "For AI agents"],
        "Foundations",
        ["Principles", "Strict or open", "Accessibility", "Architecture", "Tokens", "*", ["Docs", "*"]],
        "Governance",
        ["How it is run", "Decisions", "Support", "Contributing", "Work on the system", "Figma", "Releases", "Adoption"],
        "Product patterns",
        ["Your own tokens", "Share between products"],
        "*",
        ["*", ["Docs", "Playground", "*"]],
      ],
    },
  ],
  framework: "@storybook/react-vite",
  // The props come from our own description of them, in utils/docs.ts.
  features: { docgenServer: false },
  typescript: { reactDocgen: false },
  core: { disableTelemetry: true },
} satisfies StorybookConfig & { experimental_manifests: PresetValue<Manifests> };
