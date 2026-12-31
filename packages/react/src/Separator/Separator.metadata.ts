import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a line between two groups that space alone doesn't keep apart"],
    antiPatterns: [
      {
        scenario: "A line between every row of a list by hand",
        reason: "One is easily left at the end",
        alternative: "Use `dividers` on `Stack`",
      },
      {
        scenario: "Lines everywhere",
        reason: "The page looks like a form to fill in",
        alternative: "Try a bigger `gap` first",
      },
    ],
  },
  examples: {
    Orientation: {
      Horizontal: {
        shows: 'orientation="horizontal"',
        when: "Use it when two parts under each other are about different things, and space alone doesn't show it.",
      },
      Vertical: { shows: 'orientation="vertical"', when: "Use it when short things stand in one row, such as links in a footer." },
      Together: "Use it when a footer needs both.",
    },
  },
  variants: {
    orientation: {
      horizontal: "Between things in a column",
      vertical: "Between things in a row",
    },
  },
  composition: {
    partners: ["Stack", "Card"],
  },
  accessibility: {
    notes: ["Is read out as a separator."],
  },
  related: {
    Stack: "lines between all children, with `dividers`",
  },
  aiHints: {
    keywords: ["line", "rule", "between groups"],
    aliases: ["Divider", "Hr", "Horizontal rule"],
  },
} satisfies ComponentMetadata;
