import { Sidebar } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppLayout } from "./examples/basic";

const meta = {
  title: "Navigation/Sidebar",
  component: Sidebar,
  // A page has one, so each example is a page of its own.
  tags: ["alone"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Sidebar>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Open: Story = { render: () => <AppLayout /> };

export const Closed: Story = { render: () => <AppLayout defaultOpen={false} /> };
