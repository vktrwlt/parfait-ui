import type { ViteUserConfig } from "vitest/config";

/**
 * How much of the components the tests reach. The unit tests and the stories each have a report of their own, for they
 * check different things. Styles are worked out while
 * building, and metadata, lists and types do nothing by themselves, so none of those count.
 */
export const coverage: NonNullable<ViteUserConfig["test"]>["coverage"] = {
  include: ["**/packages/react/src/**/*.{ts,tsx}"],
  exclude: ["**/*.metadata.ts", "**/*.figma.ts", "**/examples/**", "**/*.{stories,test}.tsx", "**/{metadata,index,options}.ts"],
  // Storybook's own folder is beside the packages, not around them.
  allowExternal: true,
  reporter: ["html", "json-summary", ["text", { skipFull: true }]],
};
