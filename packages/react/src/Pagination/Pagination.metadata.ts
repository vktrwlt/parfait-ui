import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a list too long to show at once, where people come back to a page"],
    antiPatterns: [
      {
        scenario: "Pages of ten for a list of twelve",
        reason: "Two rows are hidden behind a press",
        alternative: "Show everything",
      },
      {
        scenario: "Buttons for pages that have their own address",
        reason: "They can't be opened in a new tab or found by search engines",
        alternative: "Use `getHref`",
      },
      {
        scenario: "Staying at the bottom after changing page",
        reason: "People land in the middle of the new list",
        alternative: "Scroll to the top of the list, and move focus to its heading",
      },
    ],
  },
  examples: {
    Pages: {
      Buttons: "Use it when the rows change without leaving the page.",
      Few: "Use it when there are up to about seven pages. All of them show.",
      Links: "Use it when each page has its own address, so people can share it and go back.",
    },
  },
  composition: {
    partners: ["Table", "DataTable"],
  },
  behavior: ["Always shows the same number of buttons, so they don't move under the pointer."],
  accessibility: {
    keyboard: {
      Tab: "Moves from page to page",
      Enter: "Shows that page",
    },
    notes: ["This page is read out as the current one.", "With two on one page, give each its own `aria-label`."],
  },
  related: {
    ScrollArea: "a long list in a small space",
    DataTable: "a table with pages of its own",
  },
  aiHints: {
    keywords: ["pages", "next page", "long list", "page numbers"],
    aliases: ["Pager", "Paginator"],
  },
} satisfies ComponentMetadata;
