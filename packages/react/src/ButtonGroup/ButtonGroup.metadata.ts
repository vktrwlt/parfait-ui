import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a main action with a menu of other ways to do it", "a few actions on the same thing, such as zoom in and out"],
    antiPatterns: [
      {
        scenario: '"Cancel" and "Save" joined together',
        reason: "They are opposites, and easy to press by mistake",
        alternative: 'Put them side by side with `gap="inline"`, or in the `actions` of a `Form`',
      },
      {
        scenario: "A button group for a choice that stays on",
        reason: "Nothing shows which one is chosen",
        alternative: "Use `ToggleGroup`",
      },
    ],
  },
  examples: {
    Content: {
      Joined: "Use it when several actions do almost the same thing, such as moving by a day or a week.",
      SplitButton: "Use it when one action is used most, and a few close relatives belong in a menu.",
      Icons: "Use it when the actions are known by their icons, such as zooming.",
    },
  },
  composition: {
    slots: {
      children: ["`Button`", "`Menu` with a `Button` as its `trigger`"],
    },
    never: {
      ButtonGroup: "Its joined edges only work for one row",
    },
    partners: ["Button", "Menu"],
  },
  content: ['In a split button, the second `Button` has nothing in it, only an `aria-label` that says what it opens: "More ways to save".'],
  accessibility: {
    keyboard: {
      Tab: "Moves from button to button",
    },
    notes: ["Needs an `aria-label` that says what the buttons are for."],
  },
  related: {
    ToggleGroup: "buttons that stay pressed",
    Menu: "more than about three actions",
  },
  aiHints: {
    keywords: ["joined buttons", "split", "zoom", "more ways to save"],
    aliases: ["Split button", "Combo button"],
  },
} satisfies ComponentMetadata;
