import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["pages three or more levels deep, such as a file in a folder"],
    antiPatterns: [
      {
        scenario: "Breadcrumbs that show the pages someone visited",
        reason: "They say where the page is, not how someone got there",
        alternative: "Show the pages above this one",
      },
      {
        scenario: "Breadcrumbs as the only way around",
        reason: "They lead up, but never sideways",
        alternative: "Add a `Sidebar` or `NavigationMenu`",
      },
    ],
  },
  examples: {
    Length: {
      Default: "Use it when the page is at least two levels down.",
      ManyLevels: "Use it when the path is long. It wraps to a new line, so every level stays in reach.",
    },
  },
  composition: {
    anatomy: `<Breadcrumbs>
  <Breadcrumbs.Item />
</Breadcrumbs>`,
    lastResort: "a step that is more than a link, such as a `Menu` of pages",
    partners: ["Heading"],
  },
  content: ["Use each page's own title.", "The last one is this page, without a link."],
  accessibility: {
    pattern: "breadcrumb",
    keyboard: {
      Tab: "Moves from link to link",
      Enter: "Goes to the page",
    },
    notes: ["The last one is read out as the current page."],
  },
  related: {
    Sidebar: "all pages of an app",
    Link: "one way back",
  },
  aiHints: {
    keywords: ["path", "where am I", "parent page", "folder"],
    aliases: ["Breadcrumb", "Path"],
  },
} satisfies ComponentMetadata;
