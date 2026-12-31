import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["picking one of many, when people know what they are looking for, such as a country", "searching a server's list while typing"],
    antiPatterns: [
      {
        scenario: "A combo box for four options",
        reason: "Typing takes longer than looking",
        alternative: "Use `RadioGroup` or `Select`",
      },
      {
        scenario: "A combo box to search the whole app",
        reason: "It expects one value for a form",
        alternative: "Use `SearchField`, or `Command` for actions",
      },
    ],
  },
  examples: {
    Options: {
      Default: "Use it when people pick one of more than about ten, and know what they are looking for.",
      Groups: "Use it when the options fall into kinds people know.",
      CustomValue: "Use it when the list only suggests, and other answers are fine too.",
    },
    State: {
      Required: "Use it when the form can't be sent without it. The label gets a star by itself, and the message appears under it.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      ReadOnly: "Use it when people may read and copy the value, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    anatomy: `<ComboBox>
  <ComboBox.Label />
  <ComboBox.Input>
    <ComboBox.Option />
    <ComboBox.Group>
      <ComboBox.Option />
    </ComboBox.Group>
  </ComboBox.Input>
  <ComboBox.Description />
  <ComboBox.Error />
</ComboBox>`,
    lastResort: "options that are more than words, such as a face beside a name",
    partners: ["Form"],
  },
  behavior: [
    "Opens on typing or pressing, not on focus, so it never covers an error.",
    "Goes back to the last picked option when the text matches nothing, unless `allowsCustomValue`.",
  ],
  content: ['Say what wasn\'t found: `emptyMessage="No city with that name"`.'],
  accessibility: {
    pattern: "combobox",
    keyboard: {
      "Arrow Down, Arrow Up": "Opens the list and moves through it",
      Enter: "Picks the option",
      Escape: "Closes the list",
    },
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
      "The number of matches is announced while typing.",
    ],
  },
  related: {
    Select: "up to about ten options",
    MultiSelect: "several options",
    SearchField: "free words to search for",
  },
  aiHints: {
    keywords: ["long list", "type to find", "country", "filter options", "search and pick", "lookup"],
    aliases: ["Autocomplete", "Typeahead", "Datalist", "Searchable select"],
  },
} satisfies ComponentMetadata;
