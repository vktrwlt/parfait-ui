import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["doing something: save, delete, send", "opening a dialog, menu or popover", "sending a form"],
    antiPatterns: [
      {
        scenario: "Two `primary` buttons side by side",
        reason: "Neither stands out, so people have to stop and read",
        alternative: "One `primary` in each area. Make the others `secondary` or `ghost`",
      },
      {
        scenario: "A button that goes to another page",
        reason: "It can't be opened in a new tab, and screen readers say the wrong thing",
        alternative: "Use `Link`",
      },
      {
        scenario: "A disabled submit button with no reason",
        reason: "People can't find out what is missing",
        alternative: "Leave it on, and show errors on the fields when it is pressed",
      },
      {
        scenario: "Swapping the button for a `Spinner` while saving",
        reason: "The page jumps, and focus is lost",
        alternative: "Set `isPending`. It keeps its size and place",
      },
    ],
  },
  examples: {
    Appearance: {
      Primary: { shows: 'appearance="primary"', when: "Use it for the one thing most people came to do. One in each area: with two, neither stands out." },
      Secondary: {
        shows: 'appearance="secondary"',
        when: "Use it when the action matters, but isn't the main one. Also the start when nothing on the page is the main one.",
      },
      Ghost: {
        shows: 'appearance="ghost"',
        when: "Use it when the action should stay out of the way: Cancel beside Save, close, or icons in a row. It has no edge, so never use it alone in the middle of a page.",
      },
      Danger: {
        shows: 'appearance="danger"',
        when: "Use it for anything that deletes or removes something, on rows too. Ask first with a `Dialog` when it can't be undone.",
      },
    },
    Size: {
      Sizes: { shows: "size", when: "Pick by where it is, not by how much it matters. Buttons beside each other share a size." },
    },
    Content: {
      WithIcon: "Use it when the icon makes it quicker to spot. An icon alone only works when everyone knows it, and it needs an `aria-label` and a `Tooltip`.",
    },
    State: {
      Pending: "Use it after a press, while the answer takes a moment. Keep the words the same: the spinner is enough.",
      Disabled: "Use it while the control can't be used yet, and the page says why. For a form, leave it on and show errors when it is pressed.",
    },
  },
  variants: {
    appearance: {
      primary: "The one thing most people came to do",
      secondary: "Other actions of some weight",
      ghost: "Quiet actions: cancel, close, icons in a row",
      danger: "Anything that deletes or removes, on rows too",
    },
    size: {
      sm: "In a table row, a card or an `Alert`",
      md: "Everywhere else",
      lg: "One big action on an otherwise empty page",
    },
  },
  composition: {
    slots: {
      children: ["a few words", "an icon", "a count in a `Badge`"],
    },
    never: {
      "anything to press": "One press would mean two things, and HTML doesn't allow it",
    },
    partners: ["Form", "Dialog", "ButtonGroup", "Menu", "Tooltip"],
  },
  behavior: ["While `isPending`, it shows a spinner, keeps its size and ignores presses.", 'Inside a `Form`, set `type="submit"` to send it.'],
  content: [
    'Start with what it does: "Save changes", "Delete project". Not "OK" or "Submit".',
    "Up to three words, with a capital only at the start.",
    "Use the same words as the title of the dialog it finishes.",
  ],
  accessibility: {
    pattern: "button",
    keyboard: {
      "Enter, Space": "Presses it",
    },
    notes: [
      "An icon-only button needs an `aria-label` that says what it does. Add a `Tooltip` for everyone else.",
      "`isPending` is announced, with `pendingLabel`.",
    ],
  },
  related: {
    Link: "going to another page or place",
    ToggleButton: "something that stays on or off",
    Menu: "several actions behind one button",
    ButtonGroup: "buttons joined into one",
  },
  aiHints: {
    keywords: ["action", "submit", "save", "click", "delete", "call to action", "press"],
    aliases: ["Icon button", "Btn", "Action button", "CTA", "Loading button"],
  },
} satisfies ComponentMetadata;
