import { Badge, Button, Field, Item, Stack } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { HelpArticle } from "./examples/text";
import { PageHeader } from "./examples/basic";

const meta = {
  title: "Layout/Stack",
  component: Stack,
} satisfies Meta<typeof Stack>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Article: Story = { render: () => <HelpArticle /> };

export const PushedApart: Story = { render: () => <PageHeader /> };

export const Column: Story = {
  render: () => (
    <Stack gap="fields">
      <Field label="Name" />
      <Field label="City" />
    </Stack>
  ),
};

export const Row: Story = {
  render: () => (
    <Stack direction="row" gap="inline" wrap>
      <Button>Save</Button>
      <Button appearance="ghost">Cancel</Button>
    </Stack>
  ),
};

export const Dividers: Story = {
  render: () => (
    <Stack as="ul" dividers>
      <Item as="li" title="Harbor">
        Ana Silva
      </Item>
      <Item as="li" title="Quay">
        Ben Okafor
      </Item>
    </Stack>
  ),
};

export const Wrapping: Story = {
  render: () => (
    <Stack direction="row" gap="inline" wrap maxWidth="sm">
      {["Design", "Research", "Urgent", "Needs review", "Second floor", "Lisbon", "2027"].map((tag) => (
        <Badge key={tag}>{tag}</Badge>
      ))}
    </Stack>
  ),
};
