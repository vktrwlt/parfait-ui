import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a set of photos of one thing, such as a room or a product", "a row of cards on a phone, where they don't fit side by side"],
    antiPatterns: [
      {
        scenario: "Something everyone must see is on the second slide",
        reason: "Many people never move past the first",
        alternative: "Put it on the page itself, or first",
      },
      {
        scenario: "A carousel for a few cards that fit side by side",
        reason: "It hides things for no reason",
        alternative: "Use a `Grid`",
      },
      {
        scenario: "News or offers that slide by themselves",
        reason: "Moving things distract, and leave before slow readers finish",
        alternative: "It never moves by itself, on purpose. Show the most important one",
      },
    ],
  },
  examples: {
    Slides: {
      OneAtATime: "Use it when each picture deserves the full width, and seeing them all isn't needed.",
      Cards: "Use it when there are several cards alike, and the next one should peek in. If people must compare them, use `Grid`.",
    },
  },
  composition: {
    slots: {
      items: ["`Image`", "`Card`"],
    },
    never: {
      Carousel: "Two sets of the same arrows, and nobody knows which they press",
    },
    anatomy: `<Carousel>
  <Carousel.Item />
</Carousel>`,
    lastResort: "items that need a `className`, such as for tests",
    partners: ["Image", "Card"],
  },
  behavior: [
    'Moves by swiping, scrolling or its two buttons, and says where you are: "2 of 5".',
    "Phones show one at a time, whatever `itemsPerView` says.",
    "Jumps instead of sliding for people who ask for less motion.",
  ],
  accessibility: {
    pattern: "carousel",
    keyboard: {
      Tab: "Reaches the row, then the buttons",
      "Arrow Left, Arrow Right": "Scrolls the row",
    },
    notes: ['Needs an `aria-label` that says what the pictures are, such as "Photos of the office".', "The place in the row is announced when it changes."],
  },
  related: {
    Grid: "cards that fit on the page together",
    Tabs: "a few views that each have a name",
  },
  aiHints: {
    keywords: ["photos", "gallery", "swipe", "slides", "pictures in a row"],
    aliases: ["Slideshow", "Slider gallery", "Gallery"],
  },
} satisfies ComponentMetadata;
