import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["questions and answers", "details that few people need, such as advanced settings"],
    antiPatterns: [
      {
        scenario: "Something everyone needs, closed",
        reason: "Most people never open it",
        alternative: "Show it on the page",
      },
      {
        scenario: "A required field inside a closed one",
        reason: "Its error can't be seen",
        alternative: "Keep it open, or outside",
      },
    ],
  },
  examples: {
    Grouping: {
      OneAtATime: "Use it when answers are read one by one. Opening one closes the others.",
      SeveralOpen: "Use it when people compare what is inside.",
      Alone: "Use it when a few settings are rarely needed, and hiding them makes the rest easier.",
    },
    State: {
      StartsOpen: "Use it when most people need it, and some want it out of the way.",
      Disabled: "Use it when there is nothing inside yet. Better: leave it out.",
    },
  },
  composition: {
    slots: {
      children: ["anything that people can do without at first"],
    },
    anatomy: `<Disclosure.Group>
  <Disclosure>
    <Disclosure.Title />
    <Disclosure.Panel />
  </Disclosure>
</Disclosure.Group>`,
    lastResort: "something beside the title or around the text",
    partners: ["Card", "Text"],
  },
  behavior: ["In a group, opening one closes the others, unless `allowsMultipleExpanded`."],
  content: ['The title says what is inside, or asks the question: "Can I change my plan later?"'],
  accessibility: {
    pattern: "disclosure",
    keyboard: {
      Tab: "Moves from title to title",
      "Enter, Space": "Opens or closes it",
    },
    notes: ["Its title is a heading. Set `level` one below the heading above it."],
  },
  related: {
    Tabs: "parts of equal weight, one at a time",
    Popover: "a little more, next to a button",
  },
  aiHints: {
    keywords: ["show more", "faq", "expand", "collapse", "advanced settings", "questions and answers"],
    aliases: ["Accordion", "Collapsible", "Details", "Expander", "Expansion panel", "Collapse", "Disclosure group", "Spoiler"],
  },
} satisfies ComponentMetadata;
