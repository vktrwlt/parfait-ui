import { Button, Card, Heading, Item, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectCard } from "./examples/basic";

const meta = {
  title: "Layout/Card",
  component: Card,
} satisfies Meta<typeof Card>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Column: Story = { render: () => <ProjectCard /> };

/** Style props change one card, the way they do on Box. */
export const Changed: StoryObj<typeof Card> = {
  args: {
    padding: 3,
    gap: 1,
    bg: "subtle",
    border: "accent",
    radius: "control",
    direction: "row",
    children: [<span key="a">One</span>, <span key="b">Two</span>],
  },
};

export const Row: Story = {
  render: () => (
    <Card direction="row" justify="between" align="baseline" wrap>
      <Text>Get a summary each Monday</Text>
      <Button appearance="secondary">Turn on</Button>
    </Card>
  ),
};

export const Subtle: Story = {
  render: () => (
    <Card bg="subtle" gap="title">
      <Heading level={3}>Need a hand?</Heading>
      <Text color="muted">Answers to common questions.</Text>
    </Card>
  ),
};

export const WithList: Story = {
  render: () => (
    <Card>
      <Heading level={3}>Owners</Heading>
      <Stack as="ul" dividers>
        <Item as="li" title="Ana Silva">
          Lisbon
        </Item>
        <Item as="li" title="Ben Okafor">
          Lagos
        </Item>
      </Stack>
    </Card>
  ),
};
