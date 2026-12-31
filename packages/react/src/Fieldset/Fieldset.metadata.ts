import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["fields that belong together, such as an address", "the sections of a long form"],
    antiPatterns: [
      {
        scenario: "A fieldset around every field",
        reason: "The names pile up, and screen readers repeat them",
        alternative: "Use one for each group of two or more",
      },
      {
        scenario: "A fieldset around radio buttons",
        reason: "The question is read out twice",
        alternative: "`RadioGroup` and `CheckboxGroup` have their own label",
      },
    ],
  },
  examples: {
    Content: {
      Default: "Use it when several fields answer one question, such as an address.",
      WithDescription: "Use it when all of them need the same explanation, so say it once.",
    },
  },
  composition: {
    slots: {
      children: ["fields"],
    },
    partners: ["Form", "Field"],
  },
  content: ['The legend is a noun: "Billing address".'],
  accessibility: {
    notes: ["The legend is read out when someone enters the group."],
  },
  related: {
    Form: "the whole form",
    Card: "a surface around any content",
  },
  aiHints: {
    keywords: ["address", "group fields", "form section", "legend"],
    aliases: ["Form group", "Field group", "Form section"],
  },
} satisfies ComponentMetadata;
