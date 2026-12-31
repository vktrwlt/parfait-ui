import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a setting that changes right away, such as notifications"],
    antiPatterns: [
      {
        scenario: "A switch in a form with a save button",
        reason: "People can't tell whether the change is already made",
        alternative: "Use `Checkbox`",
      },
      {
        scenario: 'A label that changes between "On" and "Off"',
        reason: "It isn't clear if it says what is, or what will be",
        alternative: 'Name the setting: "Email notifications"',
      },
    ],
  },
  examples: {
    State: {
      Default: "Use it when a setting changes right away. If people must press Save, use `Checkbox`.",
      On: "Use it when the setting is on already.",
      ReadOnly: "Use it when they may see the setting but not change it.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    slots: {
      children: ["the name of the setting"],
    },
    partners: ["Item", "Card"],
  },
  behavior: ["If saving fails, set it back and say why with a `toast`."],
  content: ['Name the setting so that "on" makes sense after it: "Dark mode".'],
  accessibility: {
    pattern: "switch",
    keyboard: {
      Space: "Turns it on or off",
    },
    notes: ["Is read out as on or off, with its label."],
  },
  related: {
    Checkbox: "a choice that is sent with a form",
    ToggleButton: "a button in a toolbar that stays pressed",
  },
  aiHints: {
    keywords: ["setting", "on off", "enable", "disable", "turn on", "preference", "notifications"],
    aliases: ["Toggle", "Toggle switch"],
  },
} satisfies ComponentMetadata;
