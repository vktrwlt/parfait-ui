import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["points in a text, such as what a plan includes", 'steps to follow, with `marker="number"`'],
    antiPatterns: [
      {
        scenario: "Rows with a picture, a status or buttons",
        reason: "A bullet before each only adds noise",
        alternative: 'Use `Item` in `<Stack as="ul" dividers>`',
      },
      {
        scenario: "Numbers when the order doesn't matter",
        reason: "People look for a first step that isn't there",
        alternative: "Leave `marker` out",
      },
      {
        scenario: 'Typing "•" or "1." in a `Text`',
        reason: "Screen readers don't hear a list, and long points don't line up",
        alternative: "Use `List`",
      },
    ],
  },
  examples: {
    Marker: {
      Bullets: { shows: 'marker="bullet"', when: "Use it when the points could stand in any order." },
      Numbers: { shows: 'marker="number"', when: "Use it for steps, or a ranking." },
    },
    Content: {
      Nested: "Use it when a point has points of its own. One level is enough for most texts.",
      LongText: "Use it when points take several lines. They line up beside the bullet.",
    },
    Size: {
      Small: "Use it beside other small text, such as under a price.",
    },
  },
  variants: {
    marker: {
      bullet: "The order doesn't matter",
      number: "The order matters: steps, or a ranking",
    },
  },
  composition: {
    slots: {
      items: ["text", "`Link`, `Kbd` or `<strong>` in the text", "another `List`, after the text"],
    },
    never: {
      Button: "A row of its own holds actions better: use `Item`",
    },
    partners: ["Stack", "Text", "Heading"],
  },
  content: ["Start each point the same way: all with a verb, or all with a thing.", "Leave out the full stop when the points aren't sentences."],
  accessibility: {
    notes: ["Is a real list, so screen readers say how many points there are.", "Say what the list is about in the text or heading before it."],
  },
  related: {
    Item: "rows with a picture, text and buttons",
    TagGroup: "short words side by side",
    Text: "a paragraph",
    Table: "several facts about each thing",
  },
  aiHints: {
    keywords: ["bullets", "bullet points", "numbered", "steps", "instructions", "points", "features included"],
    aliases: ["Bulleted list", "Unordered list", "Ordered list", "Numbered list", "UL", "OL"],
  },
} satisfies ComponentMetadata;
