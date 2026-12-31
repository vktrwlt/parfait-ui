import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["picking one of two to five options, when comparing them helps"],
    antiPatterns: [
      {
        scenario: "Yes and No as two radio buttons",
        reason: "It takes twice the room of one question",
        alternative: "Use `Checkbox`, or `Switch` when it applies at once",
      },
      {
        scenario: "Ten options in a column",
        reason: "They push the rest of the form away",
        alternative: "Use `Select`",
      },
    ],
  },
  examples: {
    Options: {
      Default: "Use it when people pick one of two to about five, and seeing them all helps.",
      Descriptions: "Use it when the names alone don't show the difference.",
    },
    State: {
      Required: "Use it when the form can't be sent without it. The label gets a star by itself, and the message appears under it.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      ReadOnly: "Use it when people may see what was picked, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
      DisabledOption: "Use it when one option isn't available now. Say why in its words.",
    },
  },
  composition: {
    anatomy: `<RadioGroup>
  <RadioGroup.Label />
  <RadioGroup.Option />
  <RadioGroup.Description />
  <RadioGroup.Error />
</RadioGroup>`,
    lastResort: "something between the options, such as a field that belongs to one",
    partners: ["Form"],
  },
  content: ["Start with the option most people want, and pick it with `defaultValue` if it is safe.", "Explain an option in its own `description`."],
  accessibility: {
    pattern: "radio",
    keyboard: {
      Tab: "Goes to the picked option, then leaves the group",
      "Arrow keys": "Picks the next or previous option",
      Space: "Picks the first one",
    },
    notes: [
      "The group's label is read out before the first option.",
      "When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
    ],
  },
  related: {
    Select: "more than about five options",
    CheckboxGroup: "any number of options",
    ToggleGroup: "a choice of view, outside a form",
  },
  aiHints: {
    keywords: ["one of a few", "plan", "choose one", "options"],
    aliases: ["Radio", "Radio button", "Radio cards"],
  },
} satisfies ComponentMetadata;
