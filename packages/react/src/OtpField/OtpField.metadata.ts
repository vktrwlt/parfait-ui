import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a code from a text message, an email or an app"],
    antiPatterns: [
      {
        scenario: "A separate input for every digit",
        reason: "Pasting and filling in by phone stop working",
        alternative: "`OtpField` is one input that looks like boxes",
      },
      {
        scenario: "No way to get another code",
        reason: "Messages get lost",
        alternative: 'Put a `ghost` button under it: "Send a new code"',
      },
    ],
  },
  examples: {
    Characters: {
      Default: "Use it when people got a code by text, email or an app. Phones offer to fill it in.",
      Letters: "Use it when the codes have letters too, such as recovery codes.",
    },
    State: {
      Filled: "Use it when part of the code is there. The next box waits for the rest.",
      WithError: "Use it when the code is wrong or too old. Say how to get a new one.",
      ReadOnly: "Use it to show a code people have to read out or copy.",
      Disabled: "Use it when the code is being checked, or too many were tried.",
    },
  },
  composition: {
    anatomy: `<OtpField>
  <OtpField.Label />
  <OtpField.Input />
  <OtpField.Description />
  <OtpField.Error />
</OtpField>`,
    lastResort: "a label with something to press in it, such as a `Link`, or another order",
    partners: ["Form", "Button"],
  },
  behavior: ["Phones offer to fill in the code.", "`onComplete` runs after the last character, so the form can send itself."],
  content: ['Say where the code went: "Sent to ana@example.com".'],
  accessibility: {
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
      "Is read out as one text box, not six.",
    ],
  },
  related: {
    Field: "a password, or any other text",
    NumberField: "an amount",
  },
  aiHints: {
    keywords: ["verification", "two-factor", "login code", "sms code", "2fa", "one-time password"],
    aliases: ["Input OTP", "Pin code", "Pin input", "Verification code", "One-time code"],
  },
} satisfies ComponentMetadata;
