import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a few filters or settings next to the button that opens them", "more about something, with a link or a button in it"],
    antiPatterns: [
      {
        scenario: "A list of actions in a popover",
        reason: "Arrow keys don't work, and screen readers don't say it is a menu",
        alternative: "Use `Menu`",
      },
      {
        scenario: "A long form in a popover",
        reason: "A press outside closes it, and what was typed is lost",
        alternative: "Use `Dialog` or `Drawer`",
      },
    ],
  },
  examples: {
    Content: {
      Filters: "Use it when a button opens a few controls, and the page behind stays usable.",
      Explanation: "Use it when a longer explanation helps some people. For a few words, use `Tooltip`.",
    },
    Placement: {
      Placements: {
        shows: "placement",
        when: "Use it when the button is at an edge, or something important would be covered. It moves by itself when there is no room.",
      },
    },
  },
  variants: {
    placement: {
      "bottom start": "Below, lined up with the button's start: the usual place",
      bottom: "Below, in the middle",
      "bottom end": "Below, for a button at the end of a row",
      "top start": "Above, lined up with the start",
      top: "Above, in the middle",
      "top end": "Above, lined up with the end",
    },
  },
  composition: {
    slots: {
      children: ["a few fields", "`Text`", "`Button`"],
      trigger: ["`Button`"],
    },
    never: {
      Popover: "Pressing in the second one is outside the first",
    },
    anatomy: `<Popover.Trigger>
  <Button />
  <Popover />
</Popover.Trigger>`,
    lastResort: "a button and a box that come from different components of yours",
    partners: ["Button", "Form"],
  },
  behavior: ["Goes to the other side when there is no room.", "Closes on Escape and a press outside."],
  accessibility: {
    pattern: "dialog-modal",
    keyboard: {
      "Enter, Space": "On the button, opens it",
      Tab: "Moves inside it",
      Escape: "Closes it, and focus returns to what opened it",
    },
    notes: ["Needs an `aria-label`."],
  },
  related: {
    Menu: "actions",
    Tooltip: "a few words",
    Dialog: "something that must be answered",
    HoverCard: "a preview with nothing to press",
  },
  aiHints: {
    keywords: ["filters", "small box", "next to a button", "bubble"],
    aliases: ["Popup", "Popper", "Toggletip", "Teaching tip", "Inline dialog"],
  },
} satisfies ComponentMetadata;
