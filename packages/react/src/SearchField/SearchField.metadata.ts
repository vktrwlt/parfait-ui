import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["finding something in a list, a page or the whole app"],
    antiPatterns: [
      {
        scenario: "Asking a server on every key press",
        reason: "Old answers arrive after new ones",
        alternative: "Wait a moment after typing stops, or use `onSubmit`",
      },
      {
        scenario: "A search box over ten rows",
        reason: "Looking is faster",
        alternative: "Leave it out",
      },
    ],
  },
  examples: {
    Label: {
      Filter: "Use it when the list on the page gets shorter while people type.",
      WithoutLabel: "Use it when the place makes it clear, such as the top of the page. Give it an `aria-label`.",
      WithDescription: "Use it when people may not know what they can search for.",
    },
    State: {
      Typed: "Use it when something is typed. The button in the box clears it.",
      Invalid: "Use it when what was typed can't be searched for. Finding nothing isn't an error: say so where the results would be.",
      ReadOnly: "Use it when the page shows the results of a search nobody can change, such as in a saved report.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    anatomy: `<SearchField>
  <SearchField.Label />
  <SearchField.Input />
  <SearchField.Description />
  <SearchField.Error />
</SearchField>`,
    lastResort: "a label with something to press in it, such as a `Link`, or another order",
    partners: ["Table", "Stack"],
  },
  content: ['Say what is searched: "Search projects", not "Search…".'],
  accessibility: {
    keyboard: {
      Enter: "Runs `onSubmit`",
      Escape: "Empties it",
    },
    notes: ["Without a visible label, it needs an `aria-label`.", 'Say how many were found in a `role="status"`.'],
  },
  related: {
    ComboBox: "picking one of a set of options",
    Command: "searching for actions",
    DataTable: "a table with its own search",
  },
  aiHints: {
    keywords: ["find", "filter a list", "query", "look up"],
    aliases: ["Search input", "Search bar", "Search"],
  },
} satisfies ComponentMetadata;
