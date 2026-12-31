import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["anything with fields that are sent together", "a dialog that asks for something"],
    antiPatterns: [
      {
        scenario: "Your own `Stack` and gaps around fields",
        reason: "Every form ends up a little different",
        alternative: "Put the fields straight in the `Form`",
      },
      {
        scenario: "The buttons left loose at the end",
        reason: "They sit as close as another field",
        alternative: "Give them as its `actions`",
      },
      {
        scenario: "Two columns of fields",
        reason: "People miss the second one",
        alternative: "One column. Only short pairs, such as city and postcode, go side by side",
      },
    ],
  },
  examples: {
    Length: {
      Short: "Use it for a few fields that belong together.",
      Sections: "Use it for more than about seven fields. Group them, and give each group a title.",
    },
    Actions: {
      WithCancel: "Use it when people may want to leave without saving. The main button comes first when it is on the page.",
    },
  },
  composition: {
    slots: {
      children: ["fields", "`Fieldset`", "`Alert`, when sending fails"],
      actions: ['`Button`: the one with `type="submit"`, and quiet ones'],
    },
    never: {
      Form: "HTML doesn't allow it: the browser drops the inner one",
    },
    anatomy: `<Form>
  <Field />
  <Fieldset />
  <Form.Actions />
</Form>`,
    lastResort: "buttons that don't come last",
    partners: ["Field", "Fieldset", "Button", "Dialog", "Alert"],
  },
  behavior: [
    "`onSubmit` runs once every field is valid. Until then, focus goes to the first wrong one.",
    "Sets the space between fields, sections and buttons, for every density.",
  ],
  content: ["Ask only for what you need, and mark what is optional in its label.", 'Name the button by its result: "Create account".'],
  accessibility: {
    keyboard: {
      Enter: "Sends the form from any one-line field",
    },
    notes: ["Every field needs a label.", "When a server refuses, put its message on the field with `serverError`."],
  },
  related: {
    Fieldset: "one group of fields inside it",
    Stack: "a layout without fields",
  },
  aiHints: {
    keywords: ["sign up", "submit", "settings form", "validation", "create account", "log in"],
    aliases: ["Form layout", "Form actions"],
  },
} satisfies ComponentMetadata;
