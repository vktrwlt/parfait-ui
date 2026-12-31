import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a wait of a few seconds, when you can't say how long"],
    antiPatterns: [
      {
        scenario: "A spinner next to a button that was pressed",
        reason: "The button looks as if it can be pressed again",
        alternative: "Set `isPending` on the `Button`",
      },
      {
        scenario: "A spinner for a minute",
        reason: "People can't tell if it is stuck",
        alternative: "Use `ProgressBar`",
      },
      {
        scenario: "A page full of spinners",
        reason: "Everything moves and nothing is said",
        alternative: "Use `Skeleton`, or one spinner for the whole section",
      },
    ],
  },
  examples: {
    Size: {
      Sizes: { shows: "size", when: "Pick by the size of what is loading." },
    },
    Content: {
      WithWords: "Use it when the wait takes more than about two seconds, or people wonder what is going on.",
    },
  },
  variants: {
    size: {
      sm: "Inside a field, or beside text",
      md: "In a card",
      lg: "In place of a whole section",
    },
  },
  composition: {
    partners: ["Field", "Card"],
  },
  accessibility: {
    notes: ['Say what is loading in its `aria-label`: "Loading projects".'],
  },
  related: {
    Button: "the wait after pressing it, with `isPending`",
    ProgressBar: "a long wait",
    Skeleton: "a page whose layout is known",
  },
  aiHints: {
    keywords: ["loading", "wait", "busy"],
    aliases: ["Loader", "Loading", "Loading indicator", "Activity indicator", "Circular progress", "Progress ring", "Progress circle"],
  },
} satisfies ComponentMetadata;
