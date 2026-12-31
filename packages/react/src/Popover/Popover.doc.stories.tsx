import { Button, Popover, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusFilter } from "./examples/basic";

const meta = {
  title: "Surfaces/Popover",
  component: Popover,
} satisfies Meta<typeof Popover>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Filters: Story = { render: () => <StatusFilter /> };

export const Explanation: Story = {
  render: () => (
    <Popover trigger={<Button appearance="ghost">How is this counted?</Button>} aria-label="How seats are counted">
      <Text>Everyone who signed in during the last 30 days takes one seat.</Text>
    </Popover>
  ),
};

export const Placements: Story = {
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <Popover trigger={<Button appearance="secondary">Bottom start</Button>} aria-label="bottom start" placement="bottom start">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Bottom</Button>} aria-label="bottom" placement="bottom">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Bottom end</Button>} aria-label="bottom end" placement="bottom end">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Top start</Button>} aria-label="top start" placement="top start">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Top</Button>} aria-label="top" placement="top">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Top end</Button>} aria-label="top end" placement="top end">
        <Text>Opens here.</Text>
      </Popover>
    </Stack>
  ),
};
