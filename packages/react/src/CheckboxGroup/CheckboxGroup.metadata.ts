import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["picking any number of a few options that all fit on the page"],
    antiPatterns: [
      {
        scenario: "Twenty checkboxes in a column",
        reason: "It pushes the rest of the form away",
        alternative: "Use `MultiSelect`",
      },
      {
        scenario: "A group where only one may be picked",
        reason: "Checkboxes promise that several can be",
        alternative: "Use `RadioGroup`",
      },
    ],
  },
  examples: {
    Content: {
      Default: "Use it when people may pick any of up to about seven options.",
      WithDescription: "Use it when the question needs a short explanation.",
    },
    State: {
      Required: "Use it when at least one must be picked.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      ReadOnly: "Use it when people may see what was picked, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    anatomy: `<CheckboxGroup>
  <CheckboxGroup.Label />
  <Checkbox />
  <CheckboxGroup.Description />
  <CheckboxGroup.Error />
</CheckboxGroup>`,
    lastResort: "checkboxes that don't all look alike, such as one that ticks all the others",
    partners: ["Checkbox", "Form"],
  },
  content: ['The label asks what to pick: "Which days do you work?"'],
  accessibility: {
    keyboard: {
      Tab: "Moves from option to option",
      Space: "Ticks or unticks it",
    },
    notes: [
      "The group's label is read out before the first option.",
      "When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
    ],
  },
  related: {
    MultiSelect: "more than about eight options",
    RadioGroup: "only one option",
    ToggleGroup: "options outside a form, such as filters",
  },
  aiHints: {
    keywords: ["pick several", "multiple choice", "which of these", "preferences"],
    aliases: ["Checkbox list", "Choice list"],
  },
} satisfies ComponentMetadata;
