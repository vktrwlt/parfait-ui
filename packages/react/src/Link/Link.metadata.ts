import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["going to another page, or a place on this one"],
    antiPatterns: [
      {
        scenario: 'A link that does something, such as "Delete"',
        reason: "Opening it in a new tab, or a search engine visiting it, can run it",
        alternative: "Use `Button`",
      },
      {
        scenario: '"Click here" or "Read more"',
        reason: "Read out in a list of links, it says nothing",
        alternative: 'Name where it goes: "Read the pricing guide"',
      },
      {
        scenario: "A link that opens a new tab without saying so",
        reason: "The back button seems broken",
        alternative: 'Say it: "Pricing (opens a new tab)"',
      },
    ],
  },
  examples: {
    Place: {
      InASentence: "Use it when a word leads to another page. When it opens a new tab, the words say so.",
      Alone: 'Use it for a link by itself, such as below a list. Say where it goes: never "Click here".',
    },
    State: {
      Disabled: "Use it when the page can't be opened yet. Usually plain text is better.",
    },
  },
  composition: {
    slots: {
      children: ["words that say where it goes"],
    },
    never: {
      "anything to press": "One press would mean two things, and HTML doesn't allow it",
    },
    partners: ["Text", "Breadcrumbs"],
  },
  accessibility: {
    pattern: "link",
    keyboard: {
      Enter: "Goes there",
    },
    notes: ["Its words must make sense without the text around them.", "Is underlined in text, so color isn't the only sign."],
  },
  related: {
    Button: "doing something",
    Item: "a whole row that leads somewhere",
    NavigationMenu: "the pages of a site",
  },
  aiHints: {
    keywords: ["go to", "external website", "url", "another page", "href", "navigate"],
    aliases: ["Anchor", "Hyperlink"],
  },
} satisfies ComponentMetadata;
