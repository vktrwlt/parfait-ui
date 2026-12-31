import { Box, Meter } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Usage } from "./examples/basic";

const meta = {
  title: "Feedback/Meter",
  component: Meter,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Meter>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const AllTones: Story = { render: () => <Usage /> };

export const Accent: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Meter label="Seats" value={12} maxValue={50} valueLabel="12 of 50" />
    </Box>
  ),
};

export const Success: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Meter label="Password strength" value={90} tone="success" valueLabel="Strong" />
    </Box>
  ),
};

export const Warning: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Meter label="Storage" value={92} tone="warning" valueLabel="Almost full" />
    </Box>
  ),
};

export const Danger: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Meter label="Monthly limit" value={100} tone="danger" valueLabel="Reached" />
    </Box>
  ),
};
