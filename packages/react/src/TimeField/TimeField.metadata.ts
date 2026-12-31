import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a time of day in a form, such as a meeting"],
    antiPatterns: [
      {
        scenario: "A time field for how long something takes",
        reason: '"1:30" could be a time or an hour and a half',
        alternative: "Use `NumberField` with a unit",
      },
      {
        scenario: "No time zone, when people are far apart",
        reason: "Everyone reads a different time",
        alternative: 'Say it in the description: "Lisbon time"',
      },
    ],
  },
  examples: {
    Format: {
      Default: "Use it when people know the time and type it. AM and PM show where their language uses them.",
      Hours24: "Use it when the place uses 24 hours whatever the language, such as a timetable.",
    },
    Place: {
      InForm: "Use it between other fields. It is only as wide as a time.",
    },
    State: {
      Limits: "Use it when only some times make sense. Say so in the help text.",
      Required: "Use it when the form can't be sent without it. The label gets a star by itself, and the message appears under it.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      ReadOnly: "Use it when people may read and copy the value, but not change it, such as after sending.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    anatomy: `<TimeField>
  <TimeField.Label />
  <TimeField.Input />
  <TimeField.Description />
  <TimeField.Error />
</TimeField>`,
    lastResort: "a label with something to press in it, such as a `Link`, or another order",
    partners: ["DatePicker", "Form"],
  },
  behavior: ["Shows 12 or 24 hours, as the person's language does. `hourCycle` changes that.", 'Takes and gives times as "09:30".'],
  accessibility: {
    keyboard: {
      "Arrow Up, Arrow Down": "Changes the hour, minute, or AM and PM",
      "Arrow Left, Arrow Right": "Moves between them",
    },
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
      "Hour and minute are each read out by name.",
    ],
  },
  related: {
    DatePicker: "a date",
    NumberField: "a length of time",
  },
  aiHints: {
    keywords: ["time of day", "hour", "clock", "meeting time", "opening hours"],
    aliases: ["Time picker", "Time input"],
  },
} satisfies ComponentMetadata;
