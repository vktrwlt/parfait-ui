import { Badge } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Statuses } from "./examples/basic";

const meta = {
  title: "Data display/Badge",
  component: Badge,
} satisfies Meta<typeof Badge>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const AllTones: Story = { render: () => <Statuses /> };

export const Neutral: Story = {
  render: () => <Badge>Draft</Badge>,
};

export const Accent: Story = {
  render: () => <Badge tone="accent">New</Badge>,
};

export const Info: Story = {
  render: () => <Badge tone="info">In review</Badge>,
};

export const Success: Story = {
  render: () => <Badge tone="success">Live</Badge>,
};

export const Warning: Story = {
  render: () => <Badge tone="warning">Ending soon</Badge>,
};

export const Danger: Story = {
  render: () => <Badge tone="danger">Failed</Badge>,
};
