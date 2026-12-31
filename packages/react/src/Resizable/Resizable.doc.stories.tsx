import { Box, Resizable } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MailLayout } from "./examples/basic";

const meta = {
  title: "Layout/Resizable",
  component: Resizable,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Resizable>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Horizontal: Story = { render: () => <MailLayout /> };

export const Vertical: Story = {
  render: () => (
    <div style={{ height: 280 }}>
      <Resizable aria-label="Height of the top" orientation="vertical">
        <Box padding={4}>Top</Box>
        <Box padding={4}>Bottom</Box>
      </Resizable>
    </div>
  ),
};
