import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["one group of related content, such as a project or a plan", "a list or form that should stand out from the page"],
    antiPatterns: [
      {
        scenario: "Cards inside cards",
        reason: "The edges pile up, and nothing stands out",
        alternative: "Use space or a `Separator` inside the card",
      },
      {
        scenario: "A card around everything on the page",
        reason: "It adds a border and says nothing",
        alternative: "Leave the page plain, with a card for each group",
      },
      {
        scenario: "Making the whole card a link by wrapping it",
        reason: "Buttons inside stop working",
        alternative: "Put a `Link` in its title, or use `Item` with `href`",
      },
    ],
  },
  examples: {
    Direction: {
      Column: { shows: 'direction="column"', when: "Use it to group a title, some text and what to do with it. Most cards are this." },
      Row: { shows: 'direction="row"', when: "Use it for something short: text on one side, a button on the other." },
    },
    Surface: {
      Subtle: "Use it when the card is less important than the cards around it, or sits on white.",
      Changed: "Use it when one card must differ. Every layout prop works, the way it does on `Box`.",
    },
    Content: {
      WithList: "Use it when the card holds rows. `dividers` on the `Stack` separates them.",
    },
  },
  variants: {
    direction: {
      column: "Most cards",
      row: "A short card with text on one side and a button on the other",
    },
  },
  composition: {
    slots: {
      children: ["anything: a `Heading`, `Text`, an `Item` list, a `Table`, a `Form`"],
    },
    never: {
      Card: "The edges pile up, and nothing stands out. Use a `Separator`, or space",
    },
    partners: ["Heading", "Stack", "Grid", "Item", "Table"],
  },
  behavior: ["Its padding and gap follow the density when you leave them out."],
  accessibility: {
    notes: ['Is a plain `div`. Use `as="section"` with an `aria-label`, or `as="article"`, when it stands on its own.'],
  },
  related: {
    Box: "a plain container",
    Item: "one row in a list",
    Alert: "a message",
  },
  aiHints: {
    keywords: ["panel", "tile", "group content", "surface", "plan"],
    aliases: ["Paper", "Panel", "Surface", "Tile", "Well"],
  },
} satisfies ComponentMetadata;
