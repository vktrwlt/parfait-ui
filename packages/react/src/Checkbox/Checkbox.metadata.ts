import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["agreeing to something, such as terms", "a yes or no that is sent with a form", "ticking rows or tasks"],
    antiPatterns: [
      {
        scenario: "A checkbox that changes something at once",
        reason: "People expect to have to save",
        alternative: "Use `Switch`",
      },
      {
        scenario: 'A label that says no: "Don\'t send me news"',
        reason: "Ticking it to say no is confusing",
        alternative: 'Ask it the other way around: "Send me news"',
      },
      {
        scenario: "`isDisabled` for a value that must be yes",
        reason: "Nobody can tell why it is grey",
        alternative: "Leave it on, and use `isRequired` with a clear `errorMessage`",
      },
    ],
  },
  examples: {
    Selection: {
      Unchecked: "Use it when people say yes or no to one thing, and it counts once the form is sent.",
      Checked: "Use it when yes is the safe answer for most people. Never for consent: they must tick that themselves.",
      Indeterminate: "Use it for a box that stands for a list, when only some of the list is ticked.",
    },
    Content: {
      WithDescription: "Use it when the label alone leaves a question open.",
      Consent: "Use it when a form can't be sent without it, such as terms.",
      SelectAll: "Use it to tick a whole list at once.",
    },
    State: {
      Required: "Send the form without ticking them: one shows the browser's own message, the other ours.",
      Invalid: "Use it after someone missed the box. Say what is needed in `errorMessage`.",
      ReadOnly: "Use it when people may see what was picked, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    slots: {
      children: ["a short sentence"],
    },
    partners: ["Form", "CheckboxGroup", "DataTable"],
  },
  content: ['Write what is true when it is ticked: "Send me a weekly summary".', "Put longer details in `description`."],
  accessibility: {
    pattern: "checkbox",
    keyboard: {
      Space: "Ticks or unticks it",
    },
    notes: ["The label can be pressed too, and `description` is read out with it.", "`isIndeterminate` is announced as partly ticked."],
  },
  related: {
    Switch: "a setting that changes right away",
    CheckboxGroup: "several options under one question",
    RadioGroup: "only one of the options",
  },
  aiHints: {
    keywords: ["agree", "terms", "tick", "yes or no", "accept", "opt in"],
    aliases: ["Check", "Tickbox"],
  },
} satisfies ComponentMetadata;
