import { Card, List, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanIncludes } from "./examples/basic";
import { InviteSteps } from "./examples/steps";

const meta = {
  title: "Text/List",
  component: List,
} satisfies Meta<typeof List>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Bullets: Story = { render: () => <PlanIncludes /> };

export const Numbers: Story = { render: () => <InviteSteps /> };

export const Nested: Story = {
  render: () => (
    <List
      items={[
        "Bring your badge",
        <>
          Pack your desk <List items={["Label each box", "Leave the screens"]} />
        </>,
        "Leave before noon",
      ]}
    />
  ),
};

export const LongText: Story = {
  render: () => (
    <Stack maxWidth="sm">
      <List
        marker="number"
        items={[
          "Check that everyone who works on the project has saved what they were doing, because the page closes for them too.",
          "Choose Archive. Nothing is deleted, and you can open it again at any time from the list of archived projects.",
        ]}
      />
    </Stack>
  ),
};

export const Small: Story = {
  render: () => (
    <Card>
      <Text size="headline" weight="bold">
        €12
      </Text>
      <List size="label" color="muted" items={["For each person, each month", "Stop whenever you like"]} />
    </Card>
  ),
};
