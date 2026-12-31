import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["showing who wrote, owns or was assigned something", "telling people or teams apart in a list"],
    antiPatterns: [
      {
        scenario: "The name stands next to an avatar that isn't `isDecorative`",
        reason: "Screen readers say the name twice",
        alternative: "Set `isDecorative` when the name is written beside it",
      },
      {
        scenario: "A product, place or logo in an avatar",
        reason: "The round shape says it is a person or team",
        alternative: "Use `Image`",
      },
    ],
  },
  examples: {
    Content: {
      Photo: "Use it when people upload pictures. While it loads, or if it fails, the initials show.",
      Initials: "Use it when there is no picture. The initials come from `name`.",
      WithName: "Use it when the name is written beside it. Set `isDecorative`, so screen readers don't say it twice.",
      InAButton: "Use it for the menu of the person who is signed in. The button's `aria-label` says what it opens, and whose it is.",
    },
    Size: {
      Sizes: { shows: "size", when: "Pick by what is beside it." },
    },
  },
  variants: {
    size: {
      sm: "In a table, or a line of text",
      md: "In a list or a menu",
      lg: "At the top of a profile",
    },
  },
  composition: {
    partners: ["AvatarGroup", "Item", "Table", "Sidebar"],
  },
  behavior: ["Shows initials while there is no picture, or when it can't be loaded."],
  accessibility: {
    notes: [
      "Is read out as a picture with the person's name, unless it is `isDecorative`.",
      "In a `Button` with an `aria-label`, the initials are added to that name, so people can say what they see.",
    ],
  },
  related: {
    AvatarGroup: "several people, overlapping, with a count of the rest",
    Image: "a picture of anything other than a person or team",
    Badge: "a word, such as a role",
  },
  aiHints: {
    keywords: ["profile picture", "user photo", "initials", "face", "member", "assignee"],
    aliases: ["Persona", "User icon"],
  },
} satisfies ComponentMetadata;
