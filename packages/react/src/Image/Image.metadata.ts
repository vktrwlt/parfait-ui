import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a photo, drawing or logo that belongs to the content", "a row of pictures that must share one shape"],
    antiPatterns: [
      {
        scenario: '`alt="image"` or a file name',
        reason: "Says nothing to someone who can't see it",
        alternative: 'Describe what matters: "Two people at a standing desk". Use `alt=""` when it only decorates',
      },
      {
        scenario: "Text inside a picture",
        reason: "It can't be translated, enlarged or read out",
        alternative: "Write it on the page",
      },
      {
        scenario: "No `ratio` in a list of cards",
        reason: "The page jumps as each one loads",
        alternative: "Set `ratio`",
      },
    ],
  },
  examples: {
    Ratio: {
      Ratios: { shows: "ratio", when: "Use it when pictures of different sizes must line up. Pick one ratio for all of them." },
    },
    Fit: {
      Cover: { shows: 'fit="cover"', when: "Use it when the edges may be cut, as with photos." },
      Contain: { shows: 'fit="contain"', when: "Use it when all of it must be seen, as with logos and screenshots." },
    },
    Place: {
      InACard: "Use it when a picture leads into a card. Its place is kept while it loads, so nothing jumps.",
    },
  },
  variants: {
    fit: {
      cover: "Fills the shape and cuts the edges: photos",
      contain: "Shows all of it: logos, screenshots",
    },
    ratio: {
      square: "1:1, for products and logos",
      landscape: "4:3, for most photos",
      wide: "16:9, for video stills and banners",
      portrait: "3:4, for posters and people",
    },
  },
  composition: {
    partners: ["Card", "Carousel", "Item"],
  },
  behavior: ["Loads when it is about to be seen."],
  content: ['Leave out "picture of": screen readers already say it is a picture.'],
  accessibility: {
    notes: ["`alt` is required, so that leaving it empty is a choice."],
  },
  related: {
    Avatar: "a person or team",
  },
  aiHints: {
    keywords: ["photo", "logo", "illustration", "thumbnail", "alt text"],
    aliases: ["Picture", "Img", "Aspect ratio"],
  },
} satisfies ComponentMetadata;
