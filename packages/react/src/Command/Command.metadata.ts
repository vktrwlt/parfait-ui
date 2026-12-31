import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["finding any action or page by typing, in an app with many", "a shortcut for people who use the app all day"],
    antiPatterns: [
      {
        scenario: "An action that can only be found here",
        reason: "Nobody can guess it exists",
        alternative: "Offer it on the page too",
      },
      {
        scenario: "Only a shortcut to open it",
        reason: "Nobody can see a shortcut",
        alternative: "Add a button that shows it, with `Kbd`",
      },
    ],
  },
  examples: {
    Place: {
      InDialog: "Use it for a list that opens from anywhere in the app, with Ctrl+K.",
      Inline: { shows: 'Item.tone="neutral"', when: "Use it when the search is the page, or part of it." },
    },
    Selection: {
      PickOne: { shows: 'Group.selectionMode="single"', when: "Use it when the commands are choices and one stays picked." },
      PickSeveral: { shows: 'Group.selectionMode="multiple"', when: "Use it when any number of them stay picked." },
    },
    Tone: {
      Deleting: { shows: 'Item.tone="danger"', when: "Use it when one of the commands deletes something. Put it last." },
    },
  },
  variants: {
    "Group.selectionMode": {
      single: "One stays picked, such as a theme",
      multiple: "Any number stay picked",
    },
    "Item.tone": {
      neutral: "Most actions",
      danger: "Deletes or removes something",
    },
  },
  composition: {
    anatomy: `<Command.Dialog> or <Command>
  <Command.Group>
    <Command.Item />
  </Command.Group>
</Command.Dialog>`,
    lastResort: "commands that are more than words, such as a face beside a name",
    partners: ["Button", "Kbd"],
  },
  behavior: ["Running a command closes the dialog.", "Matches any part of the text. `textValue` adds other words."],
  content: ['Start with a verb: "Create project", "Go to settings".'],
  accessibility: {
    pattern: "combobox",
    keyboard: {
      "Ctrl + the `shortcut` letter": "Opens and closes the dialog. Cmd on a Mac",
      "Arrow Up, Arrow Down": "Moves through the list while typing",
      Enter: "Runs the command",
      Escape: "Empties the search, then closes the dialog",
    },
    notes: ["Needs an `aria-label`.", "The picked command is read out while the cursor stays in the search box."],
  },
  related: {
    ComboBox: "a value in a form",
    Menu: "a few actions",
    SearchField: "searching content",
  },
  aiHints: {
    keywords: ["quick actions", "search actions", "ctrl k", "keyboard launcher", "power users"],
    aliases: ["Command palette", "Cmdk", "Command menu", "Spotlight"],
  },
} satisfies ComponentMetadata;
