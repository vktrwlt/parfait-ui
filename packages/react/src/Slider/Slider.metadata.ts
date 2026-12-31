import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a rough amount where the effect shows at once, such as volume"],
    antiPatterns: [
      {
        scenario: "A slider for a price or an age",
        reason: "It is hard to land on an exact number",
        alternative: "Use `NumberField`",
      },
      {
        scenario: "Saving on every step of a drag",
        reason: "It sends dozens of requests",
        alternative: "Save in `onChangeEnd`",
      },
    ],
  },
  examples: {
    Value: {
      Default: "Use it when about right is good enough, and people see or hear the result at once.",
      Steps: "Use it when only a few values make sense.",
      Units: "Use it when the number means nothing without its unit.",
    },
    State: {
      ReadOnly: "Use it when people may see the amount but not change it.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    partners: ["Form", "Card"],
  },
  accessibility: {
    pattern: "slider",
    keyboard: {
      "Arrow keys": "One step more or less",
      "Page Up, Page Down": "A bigger step",
      "Home, End": "The lowest or highest",
    },
    notes: ["Needs a `label`, or an `aria-label`.", "Its value is read out as it is written, with `formatOptions`."],
  },
  related: {
    NumberField: "an exact amount",
    Meter: "a level nobody can change",
  },
  aiHints: {
    keywords: ["volume", "brightness", "zoom level", "rough amount", "drag"],
    aliases: ["Range", "Range input", "Range slider"],
  },
} satisfies ComponentMetadata;
