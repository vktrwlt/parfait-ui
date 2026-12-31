import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a faster way to actions on a file, a row or a picture, for people with a mouse"],
    antiPatterns: [
      {
        scenario: "Actions that are only in the right-click menu",
        reason: "iPhones can't open it, and few people look",
        alternative: "Show the same `Menu` from a button too",
      },
      {
        scenario: "A context menu over plain text",
        reason: "It takes away the browser's own: copy, translate, look up",
        alternative: "Use it only on things people move or change",
      },
    ],
  },
  examples: {
    Content: {
      OnACard: "Use it when a thing on the page has actions. Offer them from a button too: on a phone and to most people, right-click is hidden.",
      Groups: "Use it when there are many actions, and some belong together.",
    },
  },
  composition: {
    slots: {
      children: ["what can be right-clicked, such as an `Item` or a `Card`"],
      menu: ["a `Menu` with its parts placed by hand"],
    },
    partners: ["Menu", "Card", "Image"],
  },
  behavior: ["Opens where the pointer is, or under what has focus."],
  accessibility: {
    pattern: "menubar",
    keyboard: {
      "Shift + F10, or the menu key": "Opens it",
      "Arrow Up, Arrow Down": "Moves through it",
      Escape: "Closes it",
    },
    notes: ["Needs an `aria-label` for the menu.", "Something inside must be able to get focus, or keyboards can't open it."],
  },
  related: {
    Menu: "actions behind a visible button",
  },
  aiHints: {
    keywords: ["right click", "secondary click", "long press"],
    aliases: ["Right-click menu"],
  },
} satisfies ComponentMetadata;
