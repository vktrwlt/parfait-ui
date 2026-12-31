import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: [
      "a problem that stays until someone fixes it, such as a failed save",
      "a warning people must see before they go on",
      "good news that belongs to this page",
    ],
    antiPatterns: [
      {
        scenario: "An alert for something that just worked",
        reason: "It takes up room, and has to be closed",
        alternative: 'Use `toast("Project saved")`',
      },
      {
        scenario: "An alert at the top for one wrong field",
        reason: "People have to look for the field it means",
        alternative: "Give the field an `errorMessage`",
      },
      {
        scenario: "A button written inside the text",
        reason: "It sits too close to the words",
        alternative: "Give it to `actions`",
      },
    ],
  },
  examples: {
    Tone: {
      Info: { shows: 'tone="info"', when: "Use it when something is good to know and nothing is wrong, such as planned work." },
      Success: {
        shows: 'tone="success"',
        when: 'Use it when something worked and the news belongs to this page, such as a finished import. For a quick "Saved", use a toast.',
      },
      Warning: { shows: 'tone="warning"', when: "Use it when something will go wrong unless they act. Say by when." },
      Danger: { shows: 'tone="danger"', when: "Use it when something failed or is blocked now. Screen readers read it out at once, so keep it for that." },
      AllTones: "To compare them. On a real page, show one at a time: several alerts compete.",
    },
    Content: {
      WithActions: "Use it when there is one thing to do about it. Use small `secondary` buttons, given to `actions`.",
      WithoutTitle: "Use it when one short sentence says it all.",
    },
  },
  variants: {
    tone: {
      info: "Good to know. Nothing is wrong",
      success: "Something worked, and it matters on this page",
      warning: "Something will go wrong unless they act",
      danger: "Something failed. Is read out at once",
    },
  },
  composition: {
    slots: {
      children: ["text", "`Link`"],
      actions: ["one or two `Button`s"],
    },
    never: {
      Button: "Loose in the text it sits against the words. `actions` places it",
    },
    partners: ["Button", "Card", "Dialog"],
  },
  content: [
    'The title says what happened: "Your changes weren\'t saved".',
    'The text says why and what to do next. Never only "Something went wrong".',
    'Name the button by what it does: "Try again", not "OK".',
  ],
  accessibility: {
    pattern: "alert",
    notes: [
      "`danger` interrupts a screen reader. The others wait their turn.",
      'A polite one that appears later can be missed. Keep a `<Box role="status">` on the page and put the `Alert` in it, with `role="none"`.',
    ],
  },
  related: {
    Toaster: "something that just happened and needs nothing done",
    Dialog: "a question that must be answered before going on",
    Empty: "nothing to show, and nothing wrong",
  },
  aiHints: {
    keywords: ["error message", "warning", "notice", "failed", "problem", "message on the page"],
    aliases: ["Banner", "Callout", "Inline message", "Message bar", "Notice", "Section message", "Inline notification"],
  },
} satisfies ComponentMetadata;
