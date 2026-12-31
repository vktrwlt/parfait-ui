import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["an app with many commands, such as an editor"],
    antiPatterns: [
      {
        scenario: "A menubar as the links of a website",
        reason: "Screen readers expect commands, not pages",
        alternative: "Use `NavigationMenu`",
      },
      {
        scenario: "A menubar with six commands in all",
        reason: "Everything is one press further away",
        alternative: "Use a row of `Button`s",
      },
    ],
  },
  examples: {
    Content: {
      Default: "Use it when an app has so many commands that people look for them by name, such as an editor.",
      WithPicks: "Use it when some commands turn parts of the screen on and off.",
    },
  },
  composition: {
    anatomy: `<Menubar>
  <Menubar.Menu>
    <Menu.Item />
  </Menubar.Menu>
</Menubar>`,
    lastResort: "a menu whose items are more than words",
    partners: ["Menu"],
  },
  behavior: ["Once one is open, pointing at another opens that one."],
  content: ["One word each, in the order people know: File, Edit, View, Help."],
  accessibility: {
    pattern: "toolbar",
    keyboard: {
      "Arrow Left, Arrow Right": "Moves along the bar, and from one open menu to the next",
      "Enter, Space, Arrow Down": "Opens a menu",
      Escape: "Closes it",
    },
    notes: ["Needs an `aria-label`.", "Tab reaches the bar once, and the arrow keys move inside it."],
  },
  related: {
    NavigationMenu: "pages of a site",
    Menu: "one button with actions",
  },
  aiHints: {
    keywords: ["file edit view", "desktop app", "editor commands"],
    aliases: ["App menu"],
  },
} satisfies ComponentMetadata;
