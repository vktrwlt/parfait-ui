import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["comparing things by the same few facts", "a few rows of numbers"],
    antiPatterns: [
      {
        scenario: "A table used to place things on the page",
        reason: "Screen readers read out rows and columns that mean nothing",
        alternative: "Use `Stack` or `Grid`",
      },
      {
        scenario: "Numbers aligned to the start",
        reason: "Their digits don't line up, so sizes are hard to compare",
        alternative: 'Set `align="end"` on the column',
      },
      {
        scenario: "A column of buttons with an empty title",
        reason: "Screen readers have no name for it",
        alternative: 'Give the column a `title` and no `value`, such as "Actions"',
      },
    ],
  },
  examples: {
    Alignment: {
      Plain: { shows: "Column.align", when: "Use it for data that only has to be read. Give the header the same `align` as its cells." },
      WithActions: { shows: "Cell.align", when: "Use it when people compare rows and act on one. Numbers and buttons go to the end." },
    },
  },
  variants: {
    "Column.align": {
      start: "Text",
      center: "Rarely: an icon by itself",
      end: "Numbers, and buttons at the end",
    },
    "Cell.align": {
      start: "Text",
      center: "Rarely: an icon by itself",
      end: "Numbers, and buttons at the end",
    },
  },
  composition: {
    anatomy: `<Table>
  <Table.Header>
    <Table.Row>
      <Table.Column />
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell />
    </Table.Row>
  </Table.Body>
</Table>`,
    lastResort: "what isn't one row for each thing, such as a row of totals or a cell across columns",
    partners: ["Card", "Pagination", "Badge", "Menu", "Empty"],
  },
  behavior: [
    "Scrolls sideways by itself when it doesn't fit.",
    "The row under the pointer fills in, to follow it across. Pressing it does nothing: put a `Link` or a `Button` in the row.",
  ],
  content: ['Column titles are one or two words. Put the unit there, "Weight (kg)", not in every cell.'],
  accessibility: {
    pattern: "table",
    keyboard: {
      "Arrow Left, Arrow Right": "Scrolls it, when it is wider than the page",
    },
    notes: ["Needs an `aria-label`.", "Mark the column that names each row with `isRowHeader`: it is read out with the others."],
  },
  related: {
    DataTable: "sorting, searching, pages or ticking rows",
    Item: "things to open, not to compare",
  },
  aiHints: {
    keywords: ["rows and columns", "compare", "numbers", "pricing", "report"],
    aliases: ["Simple table"],
  },
} satisfies ComponentMetadata;
