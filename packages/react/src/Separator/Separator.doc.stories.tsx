import { Link, Separator, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Footer } from "./examples/basic";

const meta = {
  title: "Layout/Separator",
  component: Separator,
} satisfies Meta<typeof Separator>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Together: Story = { render: () => <Footer /> };

export const Horizontal: Story = {
  render: () => (
    <Stack>
      <Text>Your details</Text>
      <Separator />
      <Text>Danger zone</Text>
    </Stack>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Stack direction="row" gap={3}>
      <Link href="/help">Help</Link>
      <Separator orientation="vertical" />
      <Link href="/terms">Terms</Link>
    </Stack>
  ),
};
