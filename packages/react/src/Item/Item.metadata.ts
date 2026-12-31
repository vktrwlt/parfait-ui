import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: [
      "a list of people, files or projects, each with some detail",
      "a row of settings with a `Switch` at the end",
      "a list where each row opens something",
    ],
    antiPatterns: [
      {
        scenario: "Rows of items to compare numbers in",
        reason: "The values don't line up",
        alternative: "Use `Table`",
      },
      {
        scenario: "The same action as a button on every row, and nothing else",
        reason: "The button repeats what pressing the row could do",
        alternative: "Make the whole item a link with `href`, or a button with `onPress`",
      },
    ],
  },
  examples: {
    Appearance: {
      List: { shows: 'appearance="plain"', when: "Use it when several things of one kind stand under each other, each with a detail and an action." },
      Outline: { shows: 'appearance="outline"', when: "Use it for one thing by itself, such as a connected account." },
    },
    Content: {
      PressableList: "Use it when each row of a list opens something. The lines keep the rows apart, so each fills up to them.",
      Links: "Use it when the whole row leads somewhere.",
      WithMedia: "Use it when a picture or an icon tells the rows apart faster.",
    },
  },
  variants: {
    appearance: {
      plain: "In a list, with `dividers` on the `Stack`",
      outline: "One by itself on the page",
    },
  },
  composition: {
    slots: {
      title: ["text", "`Link`"],
      children: ["one or two lines of text"],
      media: ["an icon", "`Avatar`", "a small `Image`"],
      actions: ["one or two `Button`s", "`Menu`", "`Badge`"],
    },
    never: {
      Item: "It is one row. Put them under each other in a list",
    },
    partners: ["Stack", "Card", "Avatar", "Switch", "Badge"],
  },
  behavior: ["With `href` or `onPress`, the whole row can be pressed. Buttons in `actions` still work by themselves."],
  content: ["The title is the name of the thing. Put what changes, such as a date, in the text under it."],
  accessibility: {
    keyboard: {
      Tab: "Reaches the item when it is a link or button, then its actions",
      Enter: "Opens it",
    },
    notes: ['Use `as="li"` inside `<Stack as="ul">`, so screen readers say how many there are.', "Only the title is the link, so that is what is read out."],
  },
  related: {
    Table: "columns to compare",
    Card: "a group of different content",
    Menu: "a list of actions",
  },
  aiHints: {
    keywords: ["row", "list row", "list of members", "people list", "settings row", "entry"],
    aliases: ["List item", "List group", "List tile", "Resource item", "Cell"],
  },
} satisfies ComponentMetadata;
