import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["showing the filters on a list, and removing them one by one", "showing the topics, skills or labels something has"],
    antiPatterns: [
      {
        scenario: "Tags that people press to switch something on",
        reason: "A tag only shows what is there, so nothing happens when it is pressed",
        alternative: "Use `ToggleGroup` for a few options, or `MultiSelect` for many",
      },
      {
        scenario: 'A status, such as "Paid", as a tag',
        reason: "It looks like something people added and can take away",
        alternative: "Use `Badge`",
      },
      {
        scenario: "`onRemove` that leaves the tag in `items`",
        reason: "The tag stays, as if the button were broken",
        alternative: "Keep the items in state, and take out the one with that `value`",
      },
    ],
  },
  examples: {
    Content: {
      Removable: "Use it when people can take each one away, such as filters.",
      ReadOnly: "Use it to only show them, such as the topics of an article. Leave out `onRemove`.",
      WithDescription: "Use it when it isn't obvious what the tags do.",
    },
    State: {
      Empty: "Use it when there may be none left. Say what that means in `emptyMessage`.",
      LongText: 'Use it for many tags, or a very long one. They wrap, and text that is too long ends in "…".',
    },
  },
  composition: {
    partners: ["MultiSelect", "SearchField", "DataTable", "Card"],
  },
  behavior: ["Tags continue on the next line when a row is full.", "Removing a tag only calls `onRemove`: the page decides what happens."],
  content: ['One to three words, as people would say it: "Due this week".', 'When a filter needs its field too, put it first: "Status: Open".'],
  accessibility: {
    keyboard: {
      Tab: "Moves to a tag, then to its remove button, then past the group",
      "Arrow keys": "Move from tag to tag",
      "Delete or Backspace": "Removes the tag, when it can be removed",
    },
    notes: ["Needs a `label` or an `aria-label`.", "Each remove button is read out with the name of its tag."],
  },
  related: {
    Badge: "a status, role or count that nobody removes",
    ToggleGroup: "a few options to switch on and off",
    MultiSelect: "picking them from a list",
  },
  aiHints: {
    keywords: ["filters", "remove filter", "topics", "skills", "labels", "chips", "active filters", "keywords"],
    aliases: ["Chip group", "Chips", "Tag list", "Filter chips", "Removable tag", "Dismissible tag"],
  },
} satisfies ComponentMetadata;
