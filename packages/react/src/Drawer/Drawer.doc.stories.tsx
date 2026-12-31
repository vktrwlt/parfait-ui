import { Drawer } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EditProject } from "./examples/basic";

const meta = {
  title: "Surfaces/Drawer",
  component: Drawer,
} satisfies Meta<typeof Drawer>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const End: Story = { render: () => <EditProject /> };

export const Start: Story = { render: () => <EditProject placement="start" /> };

export const Bottom: Story = { render: () => <EditProject placement="bottom" /> };
