import { Box, Skeleton } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PersonLoading } from "./examples/basic";

const meta = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Skeleton>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const WholeCard: Story = { render: () => <PersonLoading /> };

export const Text: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Skeleton lines={3} />
    </Box>
  ),
};

export const Control: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Skeleton shape="control" />
    </Box>
  ),
};

export const Circle: Story = {
  render: () => <Skeleton shape="circle" />,
};

export const Picture: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Skeleton shape="image" />
    </Box>
  ),
};
