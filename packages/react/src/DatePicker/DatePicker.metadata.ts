import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a date in a form, near or far away", "a first and last date, such as a holiday or a report"],
    antiPatterns: [
      {
        scenario: "Two date pickers for a start and an end",
        reason: "Nothing stops the end coming before the start",
        alternative: "Use one with `isRange`",
      },
      {
        scenario: 'A text field with "DD/MM/YYYY" in it',
        reason: "Half the world writes dates the other way around",
        alternative: "`DatePicker` uses the order of the person's language by itself",
      },
      {
        scenario: "A limit that is only in the code, with `minValue`",
        reason: "People find out after picking",
        alternative: 'Say it in the description: "From tomorrow"',
      },
    ],
  },
  examples: {
    Selection: {
      SingleDay: "Use it when people know the date, or want to check the weekday.",
      Range: "Use it when they give a first and a last day.",
      RangePresets: "Use it when most people want one of a few ranges, such as the last 30 days.",
    },
    State: {
      Limits: "Use it when only some dates make sense. Say so in the help text.",
      Required: "Use it when the form can't be sent without it. The label gets a star by itself, and the message appears under it.",
      RangeRequired: "Use it when both days must be given.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      RangeWrongOrder: "Use it when the last day comes before the first. It says so by itself once sent.",
      ReadOnly: "Use it when people may read and copy the value, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
      RangeDisabled: "The same, for a range.",
    },
  },
  composition: {
    anatomy: `<DatePicker>
  <DatePicker.Label />
  <DatePicker.Input />
  <DatePicker.Description />
  <DatePicker.Error />
</DatePicker>`,
    lastResort: "a label with something to press in it, such as a `Link`, or another order",
    partners: ["Form", "TimeField"],
  },
  behavior: ["Can be typed in or picked from a calendar.", 'Takes and gives dates as "2026-12-24", whatever the language.'],
  accessibility: {
    keyboard: {
      "Arrow Up, Arrow Down": "Changes the day, month or year you are on",
      "Arrow Left, Arrow Right": "Moves between them",
      "Alt + Arrow Down": "Opens the calendar",
      Escape: "Closes it",
    },
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
      "Day, month and year are each read out by name.",
    ],
  },
  related: {
    Calendar: "a month that is always visible",
    TimeField: "a time of day",
  },
  aiHints: {
    keywords: ["date", "deadline", "due date", "birthday", "from and to", "holiday", "period"],
    aliases: ["Date field", "Date input", "Date range", "Date range picker", "Date range field"],
  },
} satisfies ComponentMetadata;
