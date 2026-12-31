import { Button, Stack, Tooltip } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CopyButton } from "./examples/basic";

const meta = {
  title: "Surfaces/Tooltip",
  component: Tooltip,
} satisfies Meta<typeof Tooltip>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const OnAnIcon: Story = { render: () => <CopyButton onCopy={() => {}} /> };

/** Not on the docs page, where it would cover what is above it. */
export const Open: Story = { tags: ["!autodocs"], render: () => <CopyButton onCopy={() => {}} isOpen /> };

export const WithShortcut: Story = {
  render: () => <Tooltip trigger={<Button appearance="secondary">Search</Button>}>Press Ctrl K</Tooltip>,
};

export const Placements: Story = {
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <Tooltip trigger={<Button appearance="secondary">Top</Button>} placement="top">
        Opens here
      </Tooltip>
      <Tooltip trigger={<Button appearance="secondary">Bottom</Button>} placement="bottom">
        Opens here
      </Tooltip>
      <Tooltip trigger={<Button appearance="secondary">Start</Button>} placement="start">
        Opens here
      </Tooltip>
      <Tooltip trigger={<Button appearance="secondary">End</Button>} placement="end">
        Opens here
      </Tooltip>
    </Stack>
  ),
};
