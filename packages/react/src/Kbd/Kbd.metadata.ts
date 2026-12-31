import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["showing a shortcut in a menu, a tooltip or help text"],
    antiPatterns: [
      {
        scenario: '"Ctrl+S" in one `Kbd`',
        reason: "It looks like one key",
        alternative: "Use one for each key",
      },
      {
        scenario: "Showing Ctrl to people on a Mac",
        reason: "The shortcut doesn't work",
        alternative: "Show the keys of their device",
      },
    ],
  },
  examples: {
    Place: {
      InASentence: "Use it when the page explains which keys to press. One `Kbd` for each key.",
      Shortcut: "Use it when a shortcut stands beside what it does.",
    },
  },
  composition: {
    slots: {
      children: ["the name of one key"],
    },
    partners: ["Tooltip", "Menu", "Command"],
  },
  content: ['Write keys as they are printed: "Ctrl", "Shift", "Esc".'],
  accessibility: {
    notes: ["Is read as text. For a symbol, such as ⌘, give the name of the key."],
  },
  related: {
    CodeBlock: "commands to type",
  },
  aiHints: {
    keywords: ["key", "hotkey", "keys to press"],
    aliases: ["Shortcut", "Keyboard", "Keyboard key"],
  },
} satisfies ComponentMetadata;
