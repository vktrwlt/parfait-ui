import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ['saying that something worked, such as "Project saved"', "offering to undo what someone just did"],
    antiPatterns: [
      {
        scenario: "A toast for an error in a form",
        reason: "It leaves, and is far from what must be fixed",
        alternative: "Give the field an `errorMessage`, or put an `Alert` on the page",
      },
      {
        scenario: "Two `Toaster`s in one app",
        reason: "Every message shows twice",
        alternative: "Put one inside the `Provider`, at the top of the app",
      },
      {
        scenario: 'A toast that says what everyone can see, such as "Page opened"',
        reason: "People learn to ignore them",
        alternative: "Say nothing",
      },
    ],
  },
  examples: {
    Tone: {
      Success: "Use it when something worked and needs nothing more. It goes away by itself.",
      Warning: "Use it when part of it worked and part didn't.",
      Danger: "Use it when something failed and the page can't show it. It stays until closed. If they must fix something, use an `Alert`.",
    },
    Actions: {
      WithUndo: "Use it when they may regret it. With an `action`, it stays until it is closed.",
    },
  },
  composition: {
    partners: ["Provider", "Button"],
  },
  behavior: ["Leaves after 6 seconds. One that is `danger` or has an `action` stays until closed.", "Shows three at a time. The others wait."],
  content: ['Say what happened in a few words: "Project saved". No full stop.', 'The button undoes it or opens it: "Undo", "View".'],
  accessibility: {
    keyboard: {
      Tab: "Reaches the messages at the end of the page, then their buttons",
    },
    notes: ["Is read out without moving the focus.", "Anything in a toast must be possible elsewhere too: some people never see it."],
  },
  related: {
    Alert: "a problem that has to be fixed",
    Dialog: "a question that needs an answer",
  },
  aiHints: {
    keywords: ["saved", "success message", "undo", "corner message", "confirmation message", "it worked", "changes saved"],
    aliases: ["Toast", "Snackbar", "Sonner", "Flag", "Notification", "Toast notification", "Toast region"],
  },
} satisfies ComponentMetadata;
