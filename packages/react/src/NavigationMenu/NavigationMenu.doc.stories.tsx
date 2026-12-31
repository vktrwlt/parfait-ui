import { NavigationMenu } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteNavigation } from "./examples/basic";

const meta = {
  title: "Navigation/NavigationMenu",
  component: NavigationMenu,
} satisfies Meta<typeof NavigationMenu>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const WithMenu: Story = { render: () => <SiteNavigation /> };

export const LinksOnly: Story = {
  render: () => (
    <NavigationMenu
      aria-label="Site"
      items={[
        { label: "Home", href: "/", isCurrent: true },
        { label: "Prices", href: "/prices" },
        { label: "Help", href: "/help" },
      ]}
    />
  ),
};
