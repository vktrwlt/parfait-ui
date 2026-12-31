import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["an amount people know: a price, a weight, a quantity"],
    antiPatterns: [
      {
        scenario: "A number field for a phone or card number",
        reason: "It adds separators, and steps up and down",
        alternative: 'Use `Field` with `inputMode="numeric"`',
      },
      {
        scenario: "The unit only in the label's brackets, for money",
        reason: "People can't tell which currency they type",
        alternative: "Use `formatOptions`: it writes the unit in the box",
      },
    ],
  },
  examples: {
    Format: {
      CountAndPrice: "Use it for an amount people may nudge up or down.",
      Currency: "Use it for money. The sign and the decimals follow the language.",
      Percent: "Use it for a share. `0.2` is 20%.",
    },
    State: {
      Limits: "Use it when there is a lowest and a highest number. Say them in the help text.",
      Required: "Use it when the form can't be sent without it. The label gets a star by itself, and the message appears under it.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      ReadOnly: "Use it when people may read and copy the value, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    anatomy: `<NumberField>
  <NumberField.Label />
  <NumberField.Input />
  <NumberField.Description />
  <NumberField.Error />
</NumberField>`,
    lastResort: "a label with something to press in it, such as a `Link`, or another order",
    partners: ["Form"],
  },
  behavior: ["Writes numbers as the person's language does: 1,234.5 or 1.234,5.", "Moves back within `minValue` and `maxValue` on leaving it."],
  accessibility: {
    keyboard: {
      "Arrow Up, Arrow Down": "One step more or less",
      "Home, End": "The lowest or highest allowed",
    },
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
    ],
  },
  related: {
    Slider: "a rough amount",
    Field: "digits that aren't an amount",
  },
  aiHints: {
    keywords: ["amount", "price", "quantity", "how many", "currency", "weight"],
    aliases: ["Number input", "Stepper", "Quantity", "Spin button"],
  },
} satisfies ComponentMetadata;
