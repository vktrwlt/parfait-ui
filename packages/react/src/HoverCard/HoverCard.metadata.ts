import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a preview of a person, project or page behind a link"],
    antiPatterns: [
      {
        scenario: "A button or link inside it",
        reason: "Keyboards can't reach it, and it closes on the way there",
        alternative: "Use `Popover`",
      },
      {
        scenario: "Something that is nowhere else",
        reason: "Phones can't open it",
        alternative: "Show it on the linked page too",
      },
    ],
  },
  examples: {
    Content: {
      Person: "Use it when a name or a link could use a short preview. Never put something there that isn't on the page behind the link.",
    },
    Placement: {
      Placements: { shows: "placement", when: "Use it when something important would be covered. It moves by itself when there is no room." },
    },
  },
  variants: {
    placement: {
      top: "Above",
      bottom: "Below: the usual place",
      start: "Before, such as at the right edge",
      end: "After, such as in a narrow list",
    },
  },
  composition: {
    slots: {
      children: ["text", "`Avatar`", "`Image`"],
      trigger: ["`Link`", "`Button`"],
    },
    never: {
      "anything to press": "Keyboards can't reach it, and it closes on the way there",
    },
    anatomy: `<HoverCard.Trigger>
  <Link />
  <HoverCard />
</HoverCard.Trigger>`,
    lastResort: "a link and a card that come from different components of yours",
    partners: ["Link", "Avatar"],
  },
  behavior: ["Opens after a short wait, so it doesn't flash while the pointer passes."],
  accessibility: {
    keyboard: {
      Tab: "Shows it when the link gets focus",
      Escape: "Closes it",
    },
    notes: ["Its text is read out after the link's."],
  },
  related: {
    Tooltip: "a few words",
    Popover: "anything to press",
  },
  aiHints: {
    keywords: ["preview", "hover details", "person card", "peek"],
    aliases: ["Preview card", "Link preview", "Profile card"],
  },
} satisfies ComponentMetadata;
