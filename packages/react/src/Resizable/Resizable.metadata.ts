import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a list beside what is picked in it, in an app people use all day"],
    antiPatterns: [
      {
        scenario: "A resizable area on a page people visit once",
        reason: "Nobody finds the line, or needs it",
        alternative: "Choose good widths yourself, with `Grid`",
      },
      {
        scenario: "No height around it",
        reason: "It has nothing to fill, and disappears",
        alternative: "Put it in something with a height",
      },
      {
        scenario: "Forgetting the size",
        reason: "People have to set it again on every visit",
        alternative: "Save it in `onResizeEnd`, and give it back as `defaultSize`",
      },
    ],
  },
  examples: {
    Orientation: {
      Horizontal: { shows: 'orientation="horizontal"', when: "Use it when a list stands beside its details, and people work with it for long." },
      Vertical: { shows: 'orientation="vertical"', when: "Use it when something wide needs more height at times, such as a log below an editor." },
    },
  },
  variants: {
    orientation: {
      horizontal: "Side by side",
      vertical: "One above the other",
    },
  },
  composition: {
    slots: {
      children: ["exactly two areas", "another `Resizable` as one of them, for three"],
    },
    partners: ["ScrollArea", "Sidebar"],
  },
  accessibility: {
    pattern: "windowsplitter",
    keyboard: {
      "Arrow keys": "Move the line. With Shift, five times as far",
      "Home, End": "Move it as far as it goes",
    },
    notes: ['Its `aria-label` names the line by what it changes: "Width of the list".'],
  },
  related: {
    Drawer: "details that come and go",
    Sidebar: "the pages of an app",
  },
  aiHints: {
    keywords: ["split view", "drag the edge", "two panes", "adjustable width"],
    aliases: ["Splitter", "Split pane", "Split panel", "Resizable panels"],
  },
} satisfies ComponentMetadata;
