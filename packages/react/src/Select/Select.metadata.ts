import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["picking one of about five to ten options in a form"],
    antiPatterns: [
      {
        scenario: "A select for two or three options",
        reason: "They are hidden behind a press for no reason",
        alternative: "Use `RadioGroup`",
      },
      {
        scenario: "A select with fifty options",
        reason: "Finding one takes long scrolling",
        alternative: "Use `ComboBox`",
      },
      {
        scenario: 'A select that does something, such as "Delete"',
        reason: "It is for a value, and a slip runs the action",
        alternative: "Use `Menu`",
      },
    ],
  },
  examples: {
    Options: {
      StartingValue: "Use it when people pick one of about five to ten, and one answer is right for most of them. Start on that one.",
      Controlled: "Use it when no answer is right for most people. Start empty, so they choose. This one is required, too.",
      Groups: "Use it when the options fall into kinds people know.",
      WithDescription: "Use it when what a choice leads to isn't clear from its name.",
    },
    State: {
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      ReadOnly: "Use it when people may read and copy the value, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    anatomy: `<Select>
  <Select.Label />
  <Select.Input>
    <Select.Option />
    <Select.Group>
      <Select.Option />
    </Select.Group>
  </Select.Input>
  <Select.Description />
  <Select.Error />
</Select>`,
    lastResort: "options that are more than words, such as a face beside a name",
    partners: ["Form"],
  },
  content: ["Order the options so people can guess where one is: by size, by date, or from A to Z."],
  accessibility: {
    pattern: "listbox",
    keyboard: {
      "Enter, Space, Arrow Down": "Opens the list",
      "Arrow Up, Arrow Down": "Moves through it",
      Letters: "Jump to the option that starts with them",
      "Enter, Space": "Picks the option",
      Escape: "Closes the list",
    },
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
    ],
  },
  related: {
    RadioGroup: "two to five short options",
    ComboBox: "more than about ten",
    MultiSelect: "several options",
    Menu: "actions, not a value",
  },
  aiHints: {
    keywords: ["choose from a list", "dropdown list", "role", "pick one"],
    aliases: ["Dropdown", "Listbox", "Picker", "Native select"],
  },
} satisfies ComponentMetadata;
