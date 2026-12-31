import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["giving one thing a background, a border or space inside", "hiding something on small screens, with `display`"],
    antiPatterns: [
      {
        scenario: "A `Box` around several children to space them",
        reason: "It has no `gap`",
        alternative: "Use `Stack` or `Grid`",
      },
      {
        scenario: "A `Box` with a border, background and padding",
        reason: "It repeats what `Card` already decides",
        alternative: "Use `Card`",
      },
      {
        scenario: '`style={{ background: "#f5f5f5" }}`',
        reason: "It stays light in dark mode",
        alternative: 'Use a token: `bg="subtle"`, or one of your own from `defineTokens`',
      },
      {
        scenario: "`style={{ zIndex: 999 }}`",
        reason: "It covers our dialogs",
        alternative: "Use `core.zIndex.sticky` or `core.zIndex.header`",
      },
      {
        scenario: "`_hover` and `onClick`, to make a button",
        reason: "The keyboard can't reach it",
        alternative: "Use `Button`, or `Item` with `onPress`",
      },
    ],
  },
  examples: {
    Surface: {
      Tinted: "Use it when a short note needs its own area. For a message about something that happened, use `Alert`.",
      Bordered: "Use it when an area must stand apart without a fill.",
      Raised: "Use it for an area that rests on top of the page. For a group of content, `Card` does this already.",
      OwnColor: "Use it when a color stands for something that only your product has, such as a night shift. For a warning or an error, use ours.",
    },
    Position: {
      StickyHeader:
        "Use it when people need a page's actions, or the name of a section, while they scroll. Take `core.zIndex.header` for the app's bar and `core.zIndex.sticky` for the rest, each with a background.",
    },
    Width: {
      ReadingWidth: "Use it when a page or a form would get too wide to read.",
    },
    State: {
      Hovered: "Use it when a row is wide, so the eye can follow it to its button.",
      FocusWithin: "Use it when a form has several parts, to show which one people are in.",
    },
  },
  composition: {
    slots: {
      children: ["anything"],
    },
    partners: ["Stack", "Grid"],
  },
  accessibility: {
    notes: ["Pick the element with `as` when it has a meaning: `main`, `nav`, `section`."],
  },
  related: {
    Stack: "arranging children in a row or column",
    Card: "a bordered surface",
    Grid: "equal columns",
  },
  aiHints: {
    keywords: ["wrapper", "background", "padding", "plain element", "hide on mobile", "sticky", "z-index", "hover", "pseudo props", "group hover"],
    aliases: ["Container", "Div", "View"],
  },
} satisfies ComponentMetadata;
