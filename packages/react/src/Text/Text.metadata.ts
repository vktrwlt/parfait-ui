import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a sentence or a paragraph", 'less important details, with `color="muted"`', 'a big number, with `size="headline"`'],
    antiPatterns: [
      {
        scenario: "Large bold text as a title",
        reason: "Screen readers don't find it",
        alternative: "Use `Heading`",
      },
      {
        scenario: "`muted` for something people must read",
        reason: "It says it can be skipped",
        alternative: "Leave the color out",
      },
      {
        scenario: "`Text` as the label of an input",
        reason: "They aren't connected, so pressing it does nothing",
        alternative: "Give the field a `label`",
      },
    ],
  },
  examples: {
    Size: {
      Sizes: { shows: "size", when: "Use it when some text matters more or less. Most of it stays `body`." },
    },
    Color: {
      Colors: { shows: "color", when: "Use it when the text itself has a meaning. Longer text stays `default` or `muted`, and the words must say it too." },
    },
    Weight: {
      Weights: { shows: "weight", when: "Use it when one word or a name must stand out. A whole bold paragraph doesn't." },
    },
    Overflow: {
      Truncated: "Use it when people wrote it, it may be long, and it must stay on one line. Show it whole somewhere else.",
    },
    Combined: {
      Together: "Use it when a short message mixes them.",
    },
  },
  variants: {
    size: {
      label: "14px: help text, captions, table details",
      body: "16px: most text",
      bodyLarge: "20px: an introduction",
      headline: "28px: a big number",
    },
    color: {
      default: "Most text",
      muted: "Less important details",
      accent: "Picked out, such as a new price",
      success: "Good news. The words must say it too",
      warning: "Needs a look. The words must say it too",
      danger: "Something wrong. The words must say it too",
      info: "Good to know",
    },
    weight: {
      regular: "Most text",
      bold: "A word that matters, or a name in a list",
    },
  },
  composition: {
    slots: {
      children: ["text", "`Link`", "`Kbd`"],
    },
    never: {
      Heading: "A paragraph can't hold it: the browser would close the paragraph first",
      Stack: "A paragraph can't hold it: the browser would close the paragraph first",
      Card: "A paragraph can't hold it: the browser would close the paragraph first",
      Table: "A paragraph can't hold it: the browser would close the paragraph first",
    },
    partners: ["Heading", "Stack", "Card"],
  },
  behavior: ["Has no margins. The space comes from the `Stack` around it."],
  accessibility: {
    notes: ["`truncate` hides the end of the text. Make sure it can be read in full somewhere."],
  },
  related: {
    Heading: "titles",
    Badge: "a status",
  },
  aiHints: {
    keywords: ["paragraph", "caption", "body text", "description", "big number", "muted"],
    aliases: ["Typography", "Paragraph", "Body", "Caption"],
  },
} satisfies ComponentMetadata;
