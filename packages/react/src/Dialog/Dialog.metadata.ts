import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a question that must be answered before going on, such as deleting", "a short form that shouldn't leave the page"],
    antiPatterns: [
      {
        scenario: "A dialog that opens by itself when the page loads",
        reason: "It is in the way, and most people close it unread",
        alternative: "Put it on the page, or use an `Alert`",
      },
      {
        scenario: "A dialog that opens another dialog",
        reason: "People lose track of where they are",
        alternative: "Put both steps in one, or use a page",
      },
      {
        scenario: '"Yes" and "No", or "OK", as buttons',
        reason: "People have to read the question again to be sure",
        alternative: 'Repeat the action: "Delete project" and "Cancel"',
      },
      {
        scenario: "`onPress` that closes it before saving is done",
        reason: "An error has nowhere to show",
        alternative: "Keep it open with `isPending`, then close it",
      },
    ],
  },
  examples: {
    Size: {
      Confirmation: {
        shows: 'size="sm"',
        when: 'Use it when something can\'t be undone. Use `role="alertdialog"`, name the action on the button, and start on the safe one.',
      },
      WithForm: { shows: 'size="md"', when: "Use it when people change one thing and come back to where they were." },
      Large: { shows: 'size="lg"', when: "Use it for a table or a long form. If it needs much more room, make it a page." },
    },
    Content: {
      LongContent: "Use it when the text is longer than the screen. The title and the buttons stay in sight.",
    },
  },
  variants: {
    size: {
      sm: "A short question",
      md: "A form with a few fields",
      lg: "A table or a long form",
    },
  },
  composition: {
    slots: {
      children: ["`Text`", "fields, when it asks for something", "`Alert`, when it fails"],
      actions: ['`Button`: "Cancel" first, then the action'],
    },
    never: {
      Dialog: "People lose track of where they are. Change what this one shows",
      Drawer: "People lose track of where they are",
    },
    anatomy: `<Dialog.Trigger>
  <Button />
  <Dialog>
    <Dialog.Title />
    <Dialog.Body />
    <Dialog.Footer />
  </Dialog>
</Dialog.Trigger>`,
    lastResort: "a title that doesn't come first, such as one under a picture",
    partners: ["Button", "Form", "Alert"],
  },
  behavior: [
    "The page behind can't be used or scrolled.",
    'Closes on Escape and a press outside. With `role="alertdialog"`, a press outside does nothing.',
    "Long content scrolls, while the title and buttons stay.",
  ],
  content: ['The title says what will happen: "Delete Harbor?"', "Say what can't be undone, and what is lost.", '"Cancel" first, then the action.'],
  accessibility: {
    pattern: "dialog-modal",
    keyboard: {
      Tab: "Moves inside it, and never leaves",
      Escape: "Closes it, and focus returns to what opened it",
    },
    notes: [
      "Needs a `title`: it is what screen readers call it.",
      'Use `role="alertdialog"` for a question, so its text is read out at once.',
      "If the action removes the button that opened it, move focus somewhere nearby yourself.",
    ],
  },
  related: {
    Drawer: "details beside a page that stays in sight",
    Popover: "something small, next to a button",
    Alert: "a message that needs no answer",
    Toaster: "something that just happened",
  },
  aiHints: {
    keywords: ["confirm", "are you sure", "delete confirmation", "window", "overlay", "ask before", "double check", "delete account"],
    aliases: ["Modal", "Alert dialog", "Confirm", "Confirm dialog", "Lightbox"],
  },
} satisfies ComponentMetadata;
