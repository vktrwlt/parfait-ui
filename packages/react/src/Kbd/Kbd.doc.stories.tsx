import { Kbd, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchHint } from "./examples/basic";

const meta = {
  title: "Text/Kbd",
  component: Kbd,
} satisfies Meta<typeof Kbd>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const InASentence: Story = { render: () => <SearchHint /> };

export const Shortcut: Story = {
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <Text>Save</Text>
      <span>
        <Kbd>Ctrl</Kbd> <Kbd>S</Kbd>
      </span>
    </Stack>
  ),
};
