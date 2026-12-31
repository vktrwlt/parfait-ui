import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: [
      "once, around the whole app",
      "a switch for dark mode or density in the app's settings",
      "a section that is always dark, or more compact than the rest",
    ],
    antiPatterns: [
      {
        scenario: "A theme kept in your own state, next to the `Provider`",
        reason: "The two get out of step",
        alternative: "Read and set it with `useProvider()`",
      },
      {
        scenario: "Asking for dark mode only through your own switch",
        reason: "People already chose it on their device",
        alternative: 'Start with "system", and let them change it',
      },
    ],
  },
  examples: {
    Theme: {
      Themes: { shows: "theme", when: "Use it when a part must always be light or dark, such as a preview. For the whole app, start with `system`." },
    },
    Brand: {
      Brands: { shows: "brand", when: "Use it to give the app the look of its brand. Set it once, on the `Provider` around the app." },
    },
    Density: {
      Densities: { shows: "density", when: "Use it when different work needs different room. Pick one for the app, and let people change it." },
    },
    Setup: {
      Settings: "Use it when people choose for themselves. The choice is remembered on their device.",
      Locale: "Use it when the app is in another language. Dates, numbers and the reading direction follow.",
      DarkInsideComfortable: "Use it when one section changes one thing. It keeps the rest from the `Provider` around it.",
    },
  },
  variants: {
    theme: {
      system: "Follows the device: the best start",
      light: "Always light",
      dark: "Always dark",
    },
    density: {
      compact: "Tables and tools people use all day",
      normal: "Most apps",
      comfortable: "Pages with little on them, and touch screens",
    },
  },
  composition: {
    slots: {
      children: ["the whole app, or one section of it"],
    },
    partners: ["Toaster", "ToggleGroup", "Switch"],
  },
  behavior: [
    "Sets the theme, brand and density on the page itself, so dialogs and menus follow. A page from a server has them from the first moment.",
    "Doesn't remember the choice. Save it in `onThemeChange` and `onDensityChange`.",
  ],
  accessibility: {
    notes: ["`locale` also sets the reading direction, and the language screen readers speak."],
  },
  related: {
    Box: "one section's background",
  },
  aiHints: {
    keywords: ["brand", "colors", "theme colors", "dark mode", "light mode", "settings", "language", "right to left", "dense", "spacious", "spacing setting"],
    aliases: ["Theme provider", "Theme", "Density", "Dark mode", "Direction provider", "Locale", "Config provider"],
  },
} satisfies ComponentMetadata;
