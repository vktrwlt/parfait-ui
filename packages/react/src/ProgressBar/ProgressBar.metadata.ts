import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["an upload, import or export that takes more than a few seconds", "how many steps of something are done"],
    antiPatterns: [
      {
        scenario: "A bar that stops at 99%",
        reason: "People think it is stuck",
        alternative: "Use `isIndeterminate` when you can't tell how long it takes",
      },
      {
        scenario: "A progress bar for a wait of a second",
        reason: "It is gone before it can be read",
        alternative: "Use `isPending` on the button, or a `Spinner`",
      },
    ],
  },
  examples: {
    Progress: {
      Percentage: "Use it when you know how far it is.",
      OwnWords: "Use it when a count says more than a percentage.",
      Indeterminate: "Use it when you don't know how long it takes. Change to a percentage once you do.",
      Together: "Use it when several tasks run at the same time.",
    },
  },
  composition: {
    partners: ["Card", "Text", "Button"],
  },
  content: ['Name the task, not the state: "Uploading 8 photos", not "Loading".'],
  accessibility: {
    notes: ["Its label and value are read out together.", "It doesn't announce that it finished. Say so with a `toast` or an `Alert`."],
  },
  related: {
    Spinner: "a short wait",
    Skeleton: "a page that is loading",
    Meter: "a level, such as storage used",
  },
  aiHints: {
    keywords: ["upload", "loading bar", "percentage", "long wait", "import", "steps done"],
    aliases: ["Progress", "Linear progress", "Progress indicator"],
  },
} satisfies ComponentMetadata;
