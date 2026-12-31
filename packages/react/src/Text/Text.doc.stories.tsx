import { Box, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Summary } from "./examples/basic";

const meta = {
  title: "Text/Text",
  component: Text,
} satisfies Meta<typeof Text>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Together: Story = { render: () => <Summary /> };

export const Sizes: Story = {
  render: () => (
    <Stack gap="choices">
      <Text size="headline">1,240</Text>
      <Text size="bodyLarge">You have used most of your storage.</Text>
      <Text size="body">Delete old files to make room.</Text>
      <Text size="label">Updated 5 minutes ago</Text>
    </Stack>
  ),
};

export const Colors: Story = {
  render: () => (
    <Stack gap="choices">
      <Text color="default">Most text</Text>
      <Text color="muted">Updated 5 minutes ago</Text>
      <Text color="accent">Now $9</Text>
      <Text color="success">Paid</Text>
      <Text color="warning">Due tomorrow</Text>
      <Text color="danger">Payment failed</Text>
      <Text color="info">In review</Text>
    </Stack>
  ),
};

export const Weights: Story = {
  render: () => (
    <Stack gap="choices">
      <Text>Regular, for most text</Text>
      <Text weight="bold">Bold, for a name in a list</Text>
    </Stack>
  ),
};

export const Truncated: Story = {
  render: () => (
    <Box style={{ width: 220 }}>
      <Text truncate>Harbor rebuild, phase two, final version.pdf</Text>
    </Box>
  ),
};
