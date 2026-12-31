import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["parts of one thing that people look at one at a time, such as a project's details and activity"],
    antiPatterns: [
      {
        scenario: "Steps that must be done in order, as tabs",
        reason: "Tabs can be opened in any order",
        alternative: 'Use one page for each step, with "Next"',
      },
      {
        scenario: "Something to compare across two tabs",
        reason: "People have to remember one while looking at the other",
        alternative: "Show both on the page",
      },
      {
        scenario: "Fields of one form spread over tabs",
        reason: "An error hides on a tab nobody sees",
        alternative: "Use a `Form` with `Fieldset`s",
      },
    ],
  },
  examples: {
    Length: {
      Default: "Use it when one thing has two to about six views, and people look at one at a time.",
      Many: "Use it when there are more than fit. Arrows at the ends scroll the row, but a `Select` is often easier.",
    },
    State: {
      DisabledTab: "Use it when a view has nothing in it yet. Better: leave it out.",
    },
  },
  composition: {
    never: {
      Tabs: "Two rows of tabs look like one choice",
    },
    anatomy: `<Tabs>
  <Tabs.List>
    <Tabs.Tab />
  </Tabs.List>
  <Tabs.Panel />
</Tabs>`,
    lastResort: "something beside the tabs, or panels in another place",
    partners: ["Card", "Table"],
  },
  behavior: [
    "When the tabs don't fit, the row scrolls: with an arrow at each end that has more, by swiping, or with the arrow keys. The open tab is always in sight.",
  ],
  content: ['One or two words, all of the same kind: "Overview", "Activity", "Settings".'],
  accessibility: {
    pattern: "tabs",
    keyboard: {
      Tab: "Goes to the open tab, then into its panel",
      "Arrow Left, Arrow Right": "Opens the next or previous tab",
      "Home, End": "Opens the first or last",
    },
    notes: [
      "Needs an `aria-label`.",
      "Each panel is read out with the name of its tab.",
      "The arrows that scroll are only for the mouse. The keyboard and screen readers reach every tab without them.",
    ],
  },
  related: {
    ToggleGroup: "the same content shown another way",
    Disclosure: "sections that can be open together",
    NavigationMenu: "separate pages",
  },
  aiHints: {
    keywords: ["sections", "split a page", "switch between", "details and activity", "one at a time"],
    aliases: ["Tab list", "Tabbed interface"],
  },
} satisfies ComponentMetadata;
