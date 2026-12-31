import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["switching how something is shown, such as list or board", "a few filters or text styles that can be on together"],
    antiPatterns: [
      {
        scenario: "A toggle group for a question in a form",
        reason: "It has no label or error",
        alternative: "Use `RadioGroup`",
      },
      {
        scenario: "A choice of view where nothing may be chosen",
        reason: "Pressing the current one leaves no view",
        alternative: "Set `isRequired`",
      },
      {
        scenario: "Seven choices in a row",
        reason: "They don't fit on a phone",
        alternative: "Use `Select`, or `Tabs` for parts of a page",
      },
    ],
  },
  examples: {
    Selection: {
      PickOne: "Use it when people switch between two to about four views, and the change shows at once.",
      Multiple: "Use it when several can be on together, such as bold and italic.",
    },
    Size: {
      Sizes: { shows: "size", when: "Pick by what is beside it." },
    },
    State: {
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  variants: {
    size: {
      sm: "Above a table or in a card",
      md: "Everywhere else",
      lg: "Next to a large `Button`",
    },
  },
  composition: {
    anatomy: `<ToggleGroup>
  <ToggleGroup.Item />
</ToggleGroup>`,
    lastResort: "a button that opens something, or has a `Tooltip`",
    partners: ["DataTable", "Stack"],
  },
  content: ['One word each, of the same kind: "Day", "Week", "Month".'],
  accessibility: {
    keyboard: {
      Tab: "Enters and leaves the group",
      "Arrow Left, Arrow Right": "Moves between the buttons",
      "Enter, Space": "Presses one",
    },
    notes: ['Needs an `aria-label` that says what is being chosen, such as "View".'],
  },
  related: {
    Tabs: "parts of a page, each with its own content",
    RadioGroup: "a choice in a form",
    ButtonGroup: "actions that don't stay pressed",
  },
  aiHints: {
    keywords: ["view switch", "list or board", "text style", "day week month"],
    aliases: ["Segmented control", "Button toggle", "Toggle button group", "Content switcher"],
  },
} satisfies ComponentMetadata;
