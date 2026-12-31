import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a long list to sort, search or split into pages", "picking rows and doing something with all of them, such as deleting"],
    antiPatterns: [
      {
        scenario: "A `DataTable` for five fixed rows",
        reason: "Search and sorting add work for nothing",
        alternative: "Use `Table`",
      },
      {
        scenario: "Rows that a server sorts or pages",
        reason: "It sorts only the rows it was given, so the order is wrong",
        alternative: "Build it from `Table`, `SearchField` and `Pagination`",
      },
      {
        scenario: "A price written as text by hand",
        reason: "It sorts and searches badly",
        alternative: "Give the number as `value`, and `formatOptions`",
      },
      {
        scenario: "Text columns without a `value`",
        reason: "They can't be searched or sorted",
        alternative: "Give each column a `value`, and use `cell` only for how it looks",
      },
    ],
  },
  examples: {
    Features: {
      Full: "Use it when people search, sort, tick and page through many rows.",
      Sortable: "Use it when only the order of a few rows matters.",
      Searchable: "Use it when people look for one row by name.",
      Controlled: "Use it when your own code sets the search or the page, such as from the page's address.",
      Selectable: "Use it when they do one thing to several rows at once. Put the buttons in `selectionActions`.",
    },
    State: {
      Ticked: "Use it to tick rows from your own code.",
      Loading: "Use it when the rows are on their way.",
      NoMatches: "Use it whenever there is a search. Say in `searchHelp` what people can search by.",
      NoRows: "Use it when there is nothing yet. Say what to do about it with `Empty`.",
    },
  },
  composition: {
    slots: {
      actions: ["`Button`"],
      selectionActions: ["`Button`s for the ticked rows"],
      empty: ["`Empty`"],
      searchHelp: ["a short sentence"],
    },
    partners: ["Empty", "Button", "Badge", "Menu"],
  },
  behavior: [
    "Sorts numbers as numbers and text by the rules of the person's language. Empty values go last.",
    'Money is found as it is shown, "€1,250.00", and as people type it, "1250".',
    "Ticked rows fill in, and stay ticked on other pages and while searching.",
    "The row under the pointer fills in, to follow it across. Pressing it does nothing: put a `Link` or a `Button` in the row.",
    "A search that finds nothing says so, with a button that clears it. A new search goes back to the first page.",
    "On a phone each row is a block: name and buttons on top, then a line for each value.",
    "`selectionActions` take the place of `actions` while rows are ticked.",
  ],
  content: ['Column titles are nouns: "Owner", not "Who owns it".', 'Name buttons for ticked rows by what they do: "Delete", not "Submit".'],
  accessibility: {
    pattern: "table",
    keyboard: {
      Tab: "Moves through the search box, column titles, checkboxes and buttons",
      "Enter, Space": "On a column title, sorts by it, then the other way around",
      Space: "On a checkbox, ticks the row",
    },
    notes: [
      "Needs an `aria-label`.",
      "Mark the column that names each row with `isRowHeader`. It can't be hidden.",
      "After deleting a row, the focus goes to the next one, or to the top of the table.",
      "The order and the number of rows found are announced.",
    ],
  },
  related: {
    Table: "a few rows that never change, or a server that sorts",
    Item: "things to open, not to compare",
  },
  aiHints: {
    keywords: ["sort", "filter", "search rows", "bulk actions", "select rows", "pages", "spreadsheet"],
    aliases: ["Data grid", "Advanced table", "React Table"],
  },
} satisfies ComponentMetadata;
