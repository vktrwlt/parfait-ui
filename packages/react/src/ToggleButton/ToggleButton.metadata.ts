import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["one thing to turn on and off in a toolbar, such as bold", "marking something as a favorite"],
    antiPatterns: [
      {
        scenario: 'Words that change when pressed: "Follow", then "Following"',
        reason: 'Screen readers say "Following, pressed", which is hard to follow',
        alternative: "Keep the words the same. The look shows the state",
      },
      {
        scenario: "A toggle button for a setting",
        reason: "It looks like an action",
        alternative: "Use `Switch`",
      },
    ],
  },
  examples: {
    Appearance: {
      Secondary: { shows: 'appearance="secondary"', when: "Use it for a button by itself, or one with words." },
      Ghost: { shows: 'appearance="ghost"', when: "Use it for one of a row of icons, such as in an editor." },
    },
    Size: {
      Sizes: { shows: "size", when: "Pick by what is beside it." },
    },
    Content: {
      WithIcon: "Use it when an icon says it at a glance. The words stay the same when it is on.",
    },
    State: {
      Selected: "Use it when the setting is on already.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  variants: {
    appearance: {
      secondary: "By itself, or with words",
      ghost: "A row of icons, such as in an editor",
    },
    size: {
      sm: "In a toolbar or a card",
      md: "Everywhere else",
      lg: "Next to a large `Button`",
    },
  },
  composition: {
    slots: {
      children: ["one or two words", "an icon", "a count in a `Badge`"],
    },
    never: {
      "anything to press": "One press would mean two things, and HTML doesn't allow it",
    },
    partners: ["Tooltip", "Stack"],
  },
  accessibility: {
    pattern: "button",
    keyboard: {
      "Enter, Space": "Presses it, or lets it go",
    },
    notes: ["Is read out as pressed or not pressed.", "An icon needs an `aria-label`."],
  },
  related: {
    Switch: "a setting",
    ToggleGroup: "picking from a few",
    Button: "something that happens once",
  },
  aiHints: {
    keywords: ["bold", "favorite", "star", "pin", "mute", "stays pressed"],
    aliases: ["Toggle icon button"],
  },
} satisfies ComponentMetadata;
