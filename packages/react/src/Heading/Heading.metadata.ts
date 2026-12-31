import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["the title of a page, a section or a card"],
    antiPatterns: [
      {
        scenario: "Picking a `level` for its size",
        reason: "Screen readers get a wrong outline of the page",
        alternative: "Pick the level by its place, and change the look with `size`",
      },
      {
        scenario: "Bold `Text` as a title",
        reason: "It can't be found by people who move from heading to heading",
        alternative: "Use `Heading`",
      },
      {
        scenario: "Levels 5 and 6 on a page of your own",
        reason: "They look like bold text, and nobody keeps track of an outline that deep",
        alternative: "Split the page. Keep them for text that already has them, such as Markdown",
      },
      {
        scenario: "Two level 1 headings",
        reason: "It isn't clear what the page is",
        alternative: "One for each page",
      },
    ],
  },
  examples: {
    Level: {
      Levels: "Use it to name a part of the page. `level` is its place in the outline: never skip one.",
      AllLevels: "Use it for text that already has six levels, such as Markdown. On a page of your own, stop at 4.",
    },
    Size: {
      Sizes: {
        shows: "size",
        when: "Use it when the outline asks for one level and the design for another size. Leave `size` out otherwise: it follows `level`.",
      },
    },
    Marketing: {
      Display: "Use it on a page that has to convince, such as a landing page. The titles of an app's own pages stay `headline` and smaller.",
    },
    Overflow: {
      Truncated: "Use it when people wrote the title and it may be very long. Show it whole somewhere else.",
    },
  },
  variants: {
    size: {
      label: "14px: as level 6",
      titleSmall: "16px: as levels 4 and 5",
      title: "18px: as level 3, in a card",
      titleLarge: "22px: as level 2, for a section",
      headline: "28px: as level 1, for a page",
      displaySmall: "32px, 28px on a phone: marketing, for one benefit that stands alone",
      display: "44px, 33px on a phone: marketing, for each part of the page",
      displayLarge: "64px, 45px on a phone: marketing, for the opening line",
    },
  },
  composition: {
    slots: {
      children: ["text", "`Link`"],
    },
    never: {
      Heading: "HTML doesn't allow it, and the outline of the page breaks",
      Button: "It becomes part of the title when read out. Put it beside, in a `Stack`",
    },
    partners: ["Text", "Card", "Stack"],
  },
  content: ["A capital only at the start, and no full stop.", 'Say what is there: "Team members", not "Welcome to your team".'],
  accessibility: {
    notes: ["Levels go 1, 2, 3, without skipping one, up to 6."],
  },
  related: {
    Text: "everything that isn't a title",
  },
  aiHints: {
    keywords: ["page title", "section title", "h1", "headline"],
    aliases: ["Title", "Header", "Headline"],
  },
} satisfies ComponentMetadata;
