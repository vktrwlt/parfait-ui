import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a long list inside a card, when the page itself must stay put", "terms to read before agreeing"],
    antiPatterns: [
      {
        scenario: "A scroll area inside another",
        reason: "People get stuck in the inner one",
        alternative: "Let the page scroll",
      },
      {
        scenario: "Something important below the edge",
        reason: "Nothing says there is more",
        alternative: "Keep it outside, or put it first",
      },
    ],
  },
  examples: {
    Content: {
      LongText: "Use it when long text must fit in a small place, such as terms above a button.",
    },
    Size: {
      Sizes: { shows: "size", when: "Pick the height by what is inside. Cut the last row in half, so people see there is more." },
    },
  },
  variants: {
    size: {
      sm: "160px: a few rows",
      md: "280px: a list in a card",
      lg: "440px: long text",
      fill: "As tall as its container, such as in `Resizable`",
    },
  },
  composition: {
    slots: {
      children: ["a long list", "a wide `Table`"],
    },
    never: {
      ScrollArea: "People get stuck in the inner one",
    },
    partners: ["Card", "Resizable", "Dialog"],
  },
  accessibility: {
    keyboard: {
      "Arrow keys, Page Up, Page Down": "Scroll it",
    },
    notes: ["Can be reached by keyboard while there is something to scroll. Needs an `aria-label` for that."],
  },
  related: {
    Pagination: "a long list in pages",
    Disclosure: "details that are hidden until asked for",
  },
  aiHints: {
    keywords: ["scroll", "overflow", "long list in a box", "scrollbar"],
    aliases: ["Scroller", "Scroll view"],
  },
} satisfies ComponentMetadata;
