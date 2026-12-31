import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["picking a day where seeing the whole month helps, such as a booking", "showing which days are free"],
    antiPatterns: [
      {
        scenario: "A calendar for a birthday",
        reason: "It takes hundreds of presses to reach the year",
        alternative: "Use `DatePicker`, where people can type",
      },
      {
        scenario: "A calendar inside a form with other fields",
        reason: "It is much taller than anything else, and has no label or error",
        alternative: "Use `DatePicker`",
      },
    ],
  },
  examples: {
    Selection: {
      SingleDay: "Use it when people pick one day, and seeing the month helps. Days that can't be picked are grey.",
      Range: "Use it when they pick a first and a last day, such as a stay.",
    },
    State: {
      Limits: "Use it when only some days make sense. Set `minValue` and `maxValue`.",
      ReadOnly: "Use it to show a day that nobody should change.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
      RangeDisabled: "The same, for a range.",
    },
  },
  composition: {
    partners: ["Card", "Popover"],
  },
  behavior: ["Shows one month, or two with `isRange`.", "Starts the week on the day the person's language does."],
  accessibility: {
    pattern: "grid",
    keyboard: {
      "Arrow keys": "Move by a day or a week",
      "Page Up, Page Down": "Move by a month. With Shift, by a year",
      "Home, End": "Move to the first or last day of the month",
      "Enter, Space": "Picks the day",
    },
    notes: ["Give it an `aria-label` that says what the date is for.", "Days that can't be picked are read out as unavailable."],
  },
  related: {
    DatePicker: "a date in a form",
  },
  aiHints: {
    keywords: ["month", "booking", "availability", "days"],
    aliases: ["Range calendar", "Date range calendar", "Month view"],
  },
} satisfies ComponentMetadata;
