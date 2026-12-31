import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["the main pages of a website, across the top"],
    antiPatterns: [
      {
        scenario: "Ten links across the top",
        reason: "They don't fit, and nobody reads them all",
        alternative: "Use five or fewer, or give one `items` of its own",
      },
      {
        scenario: "Buttons that do something in it",
        reason: "People expect to go to a page",
        alternative: "Put them beside it, as a `Button`",
      },
    ],
  },
  examples: {
    Content: {
      WithMenu: "Use it when a site has a few main pages, and some of them hold more.",
      LinksOnly: "Use it when there are up to about five pages and nothing below them.",
    },
  },
  composition: {
    anatomy: `<NavigationMenu>
  <NavigationMenu.Link />
  <NavigationMenu.Menu>
    <Link />
  </NavigationMenu.Menu>
</NavigationMenu>`,
    lastResort: "a menu with its own layout, such as pages in two columns",
    partners: ["Link", "Item", "Button"],
  },
  behavior: ["Menus open on a press, not by pointing, so they work on phones too.", "Closes when a link in it is pressed."],
  content: ["Name pages in one or two words, as their own titles do."],
  accessibility: {
    pattern: "disclosure",
    keyboard: {
      Tab: "Moves from link to link",
      "Enter, Space": "Opens a menu",
      Escape: "Closes it",
    },
    notes: ['Needs an `aria-label`, such as "Main".', "Set `isCurrent` on this page's link: it is read out as the current page."],
  },
  related: {
    Sidebar: "many pages, or an app",
    Menubar: "commands",
    Tabs: "parts of one page",
  },
  aiHints: {
    keywords: ["header links", "website menu", "top menu", "site navigation"],
    aliases: ["Navbar", "Top nav", "Mega menu", "Header navigation"],
  },
} satisfies ComponentMetadata;
