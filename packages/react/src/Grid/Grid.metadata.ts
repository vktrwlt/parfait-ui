import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["cards or pictures in equal columns", "short pairs of fields, such as city and postcode"],
    antiPatterns: [
      {
        scenario: "The same number of columns on a phone",
        reason: "Each becomes too narrow to read",
        alternative: "Start with one: `columns={{ base: 1, md: 3 }}`",
      },
      {
        scenario: "A grid for a row of buttons",
        reason: "They stretch to equal widths",
        alternative: 'Use `<Stack direction="row" gap="inline" wrap>`',
      },
      {
        scenario: "A grid that lines up rows of data",
        reason: "Screen readers can't tell what belongs to what",
        alternative: "Use `Table`",
      },
    ],
  },
  examples: {
    Columns: {
      PerScreen: "Use it when the number of columns must change with the screen. Start from `base`, for phones.",
      EqualColumns: "Use it when a few small things always fit beside each other, on a phone too.",
      FieldsSideBySide: "Use it when two short fields belong together, such as a first and last name.",
    },
  },
  composition: {
    slots: {
      children: ["things of the same kind, such as `Card`s"],
    },
    partners: ["Card", "Image", "Form"],
  },
  behavior: ["Children wrap to new rows, and those in a row are equally tall."],
  accessibility: {
    notes: ["Is read in the order it is written, so keep that order on every screen size."],
  },
  related: {
    Stack: "one row or column, each as wide as it needs",
    Table: "facts to compare",
  },
  aiHints: {
    keywords: ["columns", "gallery layout", "equal width", "responsive"],
    aliases: ["Simple grid", "Columns", "Row and col"],
  },
} satisfies ComponentMetadata;
