import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["the details of a row, while the list stays in sight", "filters or settings with more than a few fields"],
    antiPatterns: [
      {
        scenario: 'A drawer for "Are you sure?"',
        reason: "It is a large panel for one line",
        alternative: "Use `Dialog`",
      },
      {
        scenario: "A drawer for a long task with many steps",
        reason: "It is narrow, and one press outside closes it",
        alternative: "Use a page of its own",
      },
    ],
  },
  examples: {
    Placement: {
      End: { shows: 'placement="end"', when: "Use it for details or a form for something on the page. The usual side." },
      Start: { shows: 'placement="start"', when: "Use it for navigation, on the side people expect it." },
      Bottom: { shows: 'placement="bottom"', when: "Use it when people use it with a thumb, on a phone." },
    },
  },
  variants: {
    placement: {
      start: "Navigation",
      end: "Details and forms",
      bottom: "Phones, within reach of a thumb",
    },
  },
  composition: {
    slots: {
      children: ["details of one thing", "fields to change it"],
      actions: ["`Button`"],
    },
    never: {
      Drawer: "The second covers the first, and people lose track of where they are",
    },
    anatomy: `<Drawer.Trigger>
  <Button />
  <Drawer>
    <Drawer.Title />
    <Drawer.Body />
    <Drawer.Footer />
  </Drawer>
</Drawer.Trigger>`,
    lastResort: "something fixed between the title and the text, such as `Tabs`",
    partners: ["Form", "Table", "Button"],
  },
  behavior: ["Slides in, unless someone asks for less motion.", "Closes on Escape and a press outside."],
  accessibility: {
    pattern: "dialog-modal",
    keyboard: {
      Tab: "Moves inside it, and never leaves",
      Escape: "Closes it, and focus returns to what opened it",
    },
    notes: ["Needs a `title`: it is what screen readers call it."],
  },
  related: {
    Dialog: "a question that must be answered",
    Resizable: "details that are always there",
    Sidebar: "the pages of an app",
  },
  aiHints: {
    keywords: ["slide in", "side details", "filters", "from the edge", "row details"],
    aliases: ["Sheet", "Side panel", "Bottom sheet", "Flyout", "Tray"],
  },
} satisfies ComponentMetadata;
