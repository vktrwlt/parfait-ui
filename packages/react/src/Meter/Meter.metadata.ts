import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["how much of something is used, such as storage or seats", "a score within known limits"],
    antiPatterns: [
      {
        scenario: "A meter for an upload",
        reason: "Screen readers say it is a level, not something that is moving along",
        alternative: "Use `ProgressBar`",
      },
      {
        scenario: "Only the color says it is nearly full",
        reason: "Some people can't see the difference",
        alternative: 'Say it in the `valueLabel` too: "9.5 of 10 GB, almost full"',
      },
    ],
  },
  examples: {
    Tone: {
      Accent: { shows: 'tone="accent"', when: "Use it when the level is neither good nor bad." },
      Success: { shows: 'tone="success"', when: "Use it when the level is good, and people want to know that." },
      Warning: { shows: 'tone="warning"', when: "Use it when the level is close to a limit, and there is still time to act." },
      Danger: { shows: 'tone="danger"', when: "Use it when the limit is reached, and something stopped working." },
      AllTones: "To compare them. Always say the level in words with `valueLabel`.",
    },
  },
  variants: {
    tone: {
      accent: "A level that is neither good nor bad",
      success: "A good level",
      warning: "Close to a limit",
      danger: "At or over the limit",
    },
  },
  composition: {
    partners: ["Card", "Text"],
  },
  content: ['Show real amounts when they help: "3 of 5 seats" says more than "60%".'],
  accessibility: {
    pattern: "meter",
    notes: ["Its label and value are read out together."],
  },
  related: {
    ProgressBar: "a task that is moving along",
    Slider: "an amount people can change",
  },
  aiHints: {
    keywords: ["storage used", "disk space", "how full", "quota", "capacity", "score", "level", "usage"],
    aliases: ["Gauge", "Capacity bar"],
  },
} satisfies ComponentMetadata;
