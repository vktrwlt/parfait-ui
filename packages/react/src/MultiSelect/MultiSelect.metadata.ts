import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["picking several of many, such as tags or team members"],
    antiPatterns: [
      {
        scenario: "A multi-select for four options",
        reason: "They could all be seen at once",
        alternative: "Use `CheckboxGroup`",
      },
      {
        scenario: "No way to see a long choice",
        reason: "The button cuts off what doesn't fit",
        alternative: "List what is picked under it, as `Badge`s",
      },
    ],
  },
  examples: {
    Options: {
      Simple: "Use it when there are more than about seven options, all of one kind.",
      Groups: "Use it when people pick several from a longer list, and the options fall into kinds.",
      Controlled: "Use it when the picks should stay in sight, as badges below.",
    },
    State: {
      Required: "Use it when the form can't be sent without it. The label gets a star by itself, and the message appears under it.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      ReadOnly: "Use it when people may read and copy the value, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    anatomy: `<MultiSelect>
  <MultiSelect.Label />
  <MultiSelect.Input>
    <MultiSelect.Option />
    <MultiSelect.Group>
      <MultiSelect.Option />
    </MultiSelect.Group>
  </MultiSelect.Input>
  <MultiSelect.Description />
  <MultiSelect.Error />
</MultiSelect>`,
    lastResort: "options that are more than words, such as a face beside a name",
    partners: ["Form", "Badge"],
  },
  behavior: ["Stays open while picking.", "A form gets each pick under the same name."],
  accessibility: {
    pattern: "listbox",
    keyboard: {
      "Enter, Space, Arrow Down": "Opens the list",
      "Arrow Up, Arrow Down": "Moves through it",
      "Enter, Space": "Picks an option, or takes it back",
      Escape: "Closes the list",
    },
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
    ],
  },
  related: {
    CheckboxGroup: "a few options",
    Select: "only one option",
  },
  aiHints: {
    keywords: ["tags", "several options", "pick many", "assign people", "labels"],
    aliases: ["Tags input", "Multi combobox", "Tag picker"],
  },
} satisfies ComponentMetadata;
