import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["saying what an icon-only button does", "showing a shortcut"],
    antiPatterns: [
      {
        scenario: "Something people need, only in a tooltip",
        reason: "Phones can't open it",
        alternative: "Write it on the page, or in the field's `description`",
      },
      {
        scenario: "A tooltip on plain text or a disabled button",
        reason: "Keyboards can't reach it",
        alternative: "Write the reason next to it",
      },
      {
        scenario: "A tooltip that repeats the button's own words",
        reason: "It covers other things and says nothing new",
        alternative: "Leave it out",
      },
    ],
  },
  examples: {
    Content: {
      OnAnIcon: "Use it when a button is only an icon. Point at it or focus it to see the words.",
      WithShortcut: "Use it when an action has keys, and people who use it often want to know them.",
    },
    Placement: {
      Placements: { shows: "placement", when: "Use it when something important would be covered. It moves by itself when there is no room." },
    },
  },
  variants: {
    placement: {
      top: "Above: the usual place",
      bottom: "Below, such as at the top of the page",
      start: "Before, such as at the right edge",
      end: "After, such as in a closed `Sidebar`",
    },
  },
  composition: {
    slots: {
      children: ["a few words", "`Kbd`"],
      trigger: ["`Button`", "`Link`"],
    },
    never: {
      "anything to press": "It closes before anyone can reach it",
    },
    anatomy: `<Tooltip.Trigger>
  <Button />
  <Tooltip />
</Tooltip.Trigger>`,
    lastResort: "a button and a tip that come from different components of yours, or a tip that is sometimes off",
    partners: ["Button", "ToggleButton", "Kbd"],
  },
  behavior: ["Shows after a short wait, and at once on keyboard focus."],
  content: ['A few words, without a full stop: "Add item".'],
  accessibility: {
    pattern: "tooltip",
    keyboard: {
      Tab: "Shows it when the button gets focus",
      Escape: "Hides it",
    },
    notes: ["The button still needs its own `aria-label`: a tooltip is only an extra."],
  },
  related: {
    Popover: "more than words, or anything to press",
    HoverCard: "a preview of a link",
  },
  aiHints: {
    keywords: ["hint", "icon label", "hover text", "shortcut hint"],
    aliases: ["Hint", "Infotip"],
  },
} satisfies ComponentMetadata;
