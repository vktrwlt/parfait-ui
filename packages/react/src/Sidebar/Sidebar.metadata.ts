import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["the pages of an app with more than about five of them"],
    antiPatterns: [
      {
        scenario: "The same icon for two pages",
        reason: "Closed, only icons show, so they can't be told apart",
        alternative: "Give every item its own",
      },
      {
        scenario: "A sidebar for a site with four pages",
        reason: "It takes a fifth of the screen",
        alternative: "Use `NavigationMenu`",
      },
      {
        scenario: "Parts placed by hand, without a `Sidebar.Toggle`",
        reason: "On a phone, there is no way to open it",
        alternative: "Give a `title`: the button comes with it",
      },
    ],
  },
  examples: {
    State: {
      Open: "Use it when an app has more pages than fit across the top. Groups keep them easy to scan.",
      Closed: "Use it when the page needs the room. Icons stay, with their names on hover, so each item needs an icon.",
    },
  },
  composition: {
    slots: {
      children: ["the page beside it"],
      header: ["the app's name", "its logo"],
      closedHeader: ["a small logo, as wide as an icon button"],
      footer: ["who is signed in", "a `Menu` that opens from their face and name"],
    },
    never: {
      Sidebar: "An app has one. Put pages in groups instead",
    },
    anatomy: `<Sidebar.Layout>
  <Sidebar>
    <Sidebar.Group>
      <Sidebar.Item />
    </Sidebar.Group>
  </Sidebar>
  <main>
    <Sidebar.Toggle />
  </main>
</Sidebar.Layout>`,
    lastResort: "a page without a bar at its top, or something between the groups, such as a `SearchField`",
    partners: ["Avatar", "Badge", "Breadcrumbs", "Menu"],
  },
  behavior: [
    "As tall as the window. It stays in view while the page scrolls, and scrolls by itself when its links don't fit.",
    "Closes to a row of icons, with the names in tooltips. The app's name becomes its first letter, or your `closedHeader`, and a `Button` its face or icon.",
    "On phones it opens over the page, and closes when a link is picked, including one in a menu that opens from it.",
  ],
  content: ['Use nouns: "Projects", "People". One line each.'],
  accessibility: {
    pattern: "landmarks",
    keyboard: {
      Tab: "Moves from page to page",
      Enter: "Goes to the page",
    },
    notes: [
      'Needs an `aria-label`, such as "Main".',
      "Set `isCurrent` on this page's item.",
      "The `header` and the `footer` are in the navigation landmark, with the pages.",
    ],
  },
  related: {
    NavigationMenu: "a website's top links",
    Drawer: "details beside the page",
    Tabs: "parts of one page",
  },
  aiHints: {
    keywords: ["app pages", "left menu", "side menu", "app shell", "dashboard navigation"],
    aliases: ["Sidenav", "Side navigation", "Navigation drawer", "App shell"],
  },
} satisfies ComponentMetadata;
