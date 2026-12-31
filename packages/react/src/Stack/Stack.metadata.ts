import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["anything in a column or a row: a page, an article, a card's content, a row of buttons", 'a list of rows, with `as="ul"` and `dividers`'],
    antiPatterns: [
      {
        scenario: "Margins on the children",
        reason: "They add up, and the first and last stick out",
        alternative: "Set `gap` on the `Stack`",
      },
      {
        scenario: "`gap={2}` for buttons side by side",
        reason: "A number doesn't follow the density",
        alternative: 'Use a name: `gap="inline"`',
      },
      {
        scenario: "A row of text and a button, aligned to the middle",
        reason: "Their letters don't line up",
        alternative: 'Use `align="baseline"`',
      },
    ],
  },
  examples: {
    Direction: {
      Column: { shows: 'direction="column"', when: "Use it when things stand under each other. Most of a page is this." },
      Row: { shows: 'direction="row"', when: 'Use it when things stand side by side. Buttons are `gap="inline"` apart, everywhere.' },
    },
    Arrangement: {
      Article: "Use it for text to read, such as a help page. Named gaps space it.",
      PushedApart: "Use it when a title is at one end and a button at the other. With `wrap`, it holds on a phone.",
      Dividers: "Use it when rows of a list need a line between them.",
      Wrapping: "Use it when you don't know how many there are, such as tags.",
    },
  },
  variants: {
    direction: {
      column: "One under the other",
      row: "Side by side. Add `wrap` when it may not fit",
    },
  },
  composition: {
    slots: {
      children: ["anything"],
    },
    partners: ["Card", "Form", "Item", "Button"],
  },
  behavior: ["Without `gap`, it uses `content`, which follows the density."],
  accessibility: {
    notes: ['Use `as="ul"` with `li` children for a real list, so screen readers say how many there are.'],
  },
  related: {
    Grid: "equal columns",
    Box: "one child",
    Form: "fields",
    List: "bullets and numbered steps",
  },
  aiHints: {
    keywords: ["row", "column", "spacing", "gap", "arrange", "side by side", "layout", "article", "help page", "long text", "paragraphs"],
    aliases: ["Flex", "HStack", "VStack", "Group", "Row", "Column", "Inline", "Cluster"],
  },
} satisfies ComponentMetadata;
