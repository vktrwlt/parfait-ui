import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a short text, such as a name or an email address", "a longer text, with `isMultiline`", "a password, web address or phone number, with `type`"],
    antiPatterns: [
      {
        scenario: "The label only as a `placeholder`",
        reason: "It disappears on typing, and is too pale to read",
        alternative: "Always give a `label`",
      },
      {
        scenario: "An error while someone is still typing",
        reason: "It says they are wrong before they are done",
        alternative: "Use `validate`: it waits until the form is sent",
      },
      {
        scenario: "`value` or `isInvalid` on `Field.Input`",
        reason: "It does nothing there",
        alternative: "Put them on `Field`",
      },
      {
        scenario: "A text field for an amount or a date",
        reason: "Anything can be typed",
        alternative: "Use `NumberField` or `DatePicker`",
      },
    ],
  },
  examples: {
    Input: {
      Default: "Use it when people type one line of text. The help text says what the label can't.",
      TextArea: "Use it when the answer may be longer than a line.",
      Types: "Use it when the text is an email address, a web address or a password. Phones then show the right keyboard.",
      AddOns: "Use it when a unit, a prefix or a small button belongs to the value.",
    },
    State: {
      Filled: "Use it when the value is known already. Never put it in the placeholder: it looks empty.",
      Required: "Use it when the form can't be sent without it. The label gets a star by itself, and the message appears under it.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      NotInvalid: "Use it when your own check passed. The browser's checks still run.",
      ReadOnly: "Use it when people may read and copy the value, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    slots: {
      start: ["an icon", "a few letters"],
      end: ["a unit", "`Kbd`", "`Spinner`", "a small `ghost` `Button`"],
    },
    anatomy: `<Field>
  <Field.Label />
  <Field.Input /> or <Field.TextArea />
  <Field.Description />
  <Field.Error />
</Field>`,
    lastResort: "a label with something to press in it, such as a `Link`, or another order",
    partners: ["Form", "Fieldset", "Button"],
  },
  behavior: ["Checks itself when the form is sent, and shows the message under it.", "`serverError` shows what a server said, until the text changes."],
  content: [
    'The label is a noun: "Work email", not "Enter your work email".',
    'Say what is needed before it goes wrong: "At least 12 characters".',
    'An error says how to fix it: "Add an @ to the address", not "Invalid email".',
  ],
  accessibility: {
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
      "Required fields get a star, and are read out as required.",
      "Set `autoComplete` on personal details, so browsers can fill them in.",
    ],
  },
  related: {
    NumberField: "an amount",
    SearchField: "words to search for",
    ComboBox: "one of a known list",
    OtpField: "a code from a message",
  },
  aiHints: {
    keywords: ["text", "name", "email", "password", "type", "comment", "form input", "phone number"],
    aliases: [
      "Textarea",
      "Multiline",
      "Input",
      "Text field",
      "Text input",
      "Form field",
      "Form control",
      "Label",
      "Input group",
      "Input addon",
      "Color picker",
      "Password input",
    ],
  },
} satisfies ComponentMetadata;
