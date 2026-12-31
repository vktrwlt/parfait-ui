import { HoverCard, Link, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Author } from "./examples/basic";

const meta = {
  title: "Surfaces/HoverCard",
  component: HoverCard,
} satisfies Meta<typeof HoverCard>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Person: Story = { render: () => <Author /> };

export const Placements: Story = {
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <HoverCard trigger={<Link href="/people/ana">Top</Link>} placement="top">
        <Text>Leads the Harbor project.</Text>
      </HoverCard>
      <HoverCard trigger={<Link href="/people/ana">Bottom</Link>} placement="bottom">
        <Text>Leads the Harbor project.</Text>
      </HoverCard>
      <HoverCard trigger={<Link href="/people/ana">Start</Link>} placement="start">
        <Text>Leads the Harbor project.</Text>
      </HoverCard>
      <HoverCard trigger={<Link href="/people/ana">End</Link>} placement="end">
        <Text>Leads the Harbor project.</Text>
      </HoverCard>
    </Stack>
  ),
};
