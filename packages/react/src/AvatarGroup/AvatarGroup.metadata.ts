import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["showing who is on a project, a task or a call in little room", "showing that several people did something, such as reviewed or liked it"],
    antiPatterns: [
      {
        scenario: "The group is the only place that says who has access",
        reason: "The bubble only shows a number, so nobody can see who the rest are",
        alternative: "Also list everyone with `Item`, such as on the project's own page or in a `Dialog`",
      },
      {
        scenario: "Hundreds of people, with only a bubble to count them",
        reason: 'It stops at "99+", so 130 and 5,000 look the same',
        alternative: 'Show a few faces, and beside them a `Button` with the exact number that opens a `Dialog` to search, as in "Many people"',
      },
      {
        scenario: "One person in a group",
        reason: "Screen readers announce a group for a single name",
        alternative: "Use `Avatar`",
      },
      {
        scenario: "`Avatar`s overlapped by hand",
        reason: "Nothing counts the ones that don't fit, and the edges run into each other",
        alternative: "Give them as `items`",
      },
    ],
  },
  examples: {
    Content: {
      Everyone: "Use it when there are only a few, so all of them fit.",
      WithMax: "Use it when there can be more than fit. A bubble counts those past `max`.",
      ManyPeople: "Use it for a hundred or more. The button has the exact number, and opens a list to search.",
      InTable: "Use it when each row has its own people. Keep the same `max` in every row, so they line up.",
    },
    Size: {
      Sizes: { shows: "size", when: "Pick by what is beside it." },
    },
  },
  variants: {
    size: {
      sm: "In a table, or a line of text",
      md: "In a card or a list",
      lg: "At the top of a page about them",
    },
  },
  composition: {
    partners: ["Avatar", "Table", "Card", "Item", "Dialog"],
  },
  behavior: ["Shows the first `max` of the `items`, in the order given.", 'The bubble stops at "99+", and isn\'t there when everyone fits.'],
  accessibility: {
    notes: [
      'Needs an `aria-label` that says who they are, such as "Reviewers".',
      "Each face is read out by name. The bubble reads its exact number, even past 99, and up to 10 names it stands for.",
    ],
  },
  related: {
    Avatar: "one person or team",
    MultiSelect: "picking the people",
  },
  aiHints: {
    keywords: ["stacked avatars", "overlapping faces", "team members", "+3 more", "collaborators", "reviewers", "participants"],
    aliases: ["Avatar stack", "Facepile", "People stack"],
  },
} satisfies ComponentMetadata;
