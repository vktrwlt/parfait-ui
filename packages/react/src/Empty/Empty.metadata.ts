import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a list, table or page that has nothing in it yet", "a search that found nothing"],
    antiPatterns: [
      {
        scenario: "An empty list that shows only white space",
        reason: "It looks broken, or still loading",
        alternative: "Show an `Empty` that says why, and what to do",
      },
      {
        scenario: "`Empty` when loading failed",
        reason: "It says there is nothing, which may not be true",
        alternative: 'Use an `Alert` with "Try again"',
      },
    ],
  },
  examples: {
    Reason: {
      FirstUse: "Use it when nothing was made yet. Say what this is for, and give the button that makes the first one.",
      NoResults: "Use it when a search or a filter found nothing. Offer the way back.",
      AllDone: "Use it when everything is finished, and that is good news.",
    },
  },
  composition: {
    slots: {
      children: ["one or two sentences"],
      actions: ["the `Button` that fills it"],
    },
    partners: ["Button", "DataTable", "Card"],
  },
  content: [
    'The title says what isn\'t there: "No projects yet".',
    'The text says why, or what will show here. The button starts it: "Create project".',
    "After a search, repeat what was searched for and offer to clear it.",
  ],
  accessibility: {
    notes: ["Its title is a heading. Set `headingLevel` one below the heading above it."],
  },
  related: {
    Alert: "something that went wrong",
    Skeleton: "something still on its way",
  },
  aiHints: {
    keywords: ["nothing here", "no results", "first use", "zero state", "blank"],
    aliases: ["Empty state", "No results", "Blank slate"],
  },
} satisfies ComponentMetadata;
