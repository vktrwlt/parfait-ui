import { NavigationMenu } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./NavigationMenu.doc.stories";

const meta = {
  title: "Navigation/NavigationMenu",
  component: NavigationMenu,
} satisfies Meta<typeof NavigationMenu>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("NavigationMenu", {
  args: {
    "aria-label": "Main",
    items: [
      { label: "Home", href: "#home", isCurrent: true },
      {
        label: "Product",
        items: [
          { label: "Planning", href: "#plan", description: "Dates and people in one place" },
          { label: "Files", href: "#files", description: "Every version, easy to find" },
        ],
      },
      { label: "Prices", href: "#prices" },
    ],
  },
  render: (props) => <NavigationMenu aria-label="Main" {...props} />,
});

export const Content = grouped(doc, "NavigationMenu", "Content");
