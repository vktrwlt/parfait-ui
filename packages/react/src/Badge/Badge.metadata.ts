import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["showing a status, such as Active or Overdue", "showing a role, a category or a count beside a name"],
    antiPatterns: [
      {
        scenario: "Something to press that looks like a badge",
        reason: "Badges don't react, and can't be reached by keyboard",
        alternative: "Use a small `Button`, a `Link` or a `ToggleButton`",
      },
      {
        scenario: "Only the color tells two statuses apart",
        reason: "People who can't see the difference miss it",
        alternative: 'Say it in the word: "Overdue", not a red "Status"',
      },
      {
        scenario: "A whole sentence in a badge",
        reason: "It is made for a word or two, and becomes a wide bar",
        alternative: "Use `Text`, or an `Alert` for a message",
      },
    ],
  },
  examples: {
    Tone: {
      Neutral: { shows: 'tone="neutral"', when: "Use it for a plain fact, such as a role, a category or a count. Start here." },
      Accent: { shows: 'tone="accent"', when: "Use it for something new, or picked out from the rest. One or two on a page." },
      Info: { shows: 'tone="info"', when: "Use it when something is under way and needs nothing from them." },
      Success: { shows: 'tone="success"', when: "Use it for something done, active or healthy." },
      Warning: { shows: 'tone="warning"', when: "Use it for something that needs a look soon, but hasn't failed." },
      Danger: { shows: 'tone="danger"', when: "Use it for something that failed, is overdue or is blocked." },
      AllTones: "To compare them. The words must make sense without the color.",
    },
  },
  variants: {
    tone: {
      neutral: "No judgement: a role, a category, a count",
      accent: "New, or picked out",
      success: "Done, active or healthy",
      warning: "Needs a look soon",
      danger: "Failed, overdue or blocked",
      info: "In progress, or good to know",
    },
  },
  composition: {
    slots: {
      children: ["one or two words", "a number"],
    },
    never: {
      "anything to press": "A badge is a label, so nothing about it says it can be pressed",
    },
    partners: ["Item", "Table", "Heading"],
  },
  content: ['One or two words, with a capital only at the start: "In review".', "Use the same word for the same status everywhere."],
  accessibility: {
    notes: ["Is read as plain text, so the word must make sense without its color."],
  },
  related: {
    TagGroup: "labels that people can remove",
    Alert: "a message with a sentence or something to do",
    ToggleButton: "a tag that can be switched on and off",
  },
  aiHints: {
    keywords: ["status", "label", "count", "role", "state", "category", "tag"],
    aliases: ["Tag", "Chip", "Pill", "Status", "Lozenge", "Indicator"],
  },
} satisfies ComponentMetadata;
