import { Spinner, Stack } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Waiting } from "./examples/basic";

const meta = {
  title: "Feedback/Spinner",
  component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const WithWords: Story = { render: () => <Waiting /> };

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </Stack>
  ),
};
