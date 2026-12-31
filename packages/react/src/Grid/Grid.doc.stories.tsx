import { Card, Field, Grid, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plans } from "./examples/basic";

const meta = {
  title: "Layout/Grid",
  component: Grid,
} satisfies Meta<typeof Grid>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const PerScreen: Story = {
  render: () => (
    <Plans
      plans={[
        { name: "Free", price: "$0" },
        { name: "Team", price: "$12" },
        { name: "Company", price: "$40" },
      ]}
    />
  ),
};

export const EqualColumns: Story = {
  render: () => (
    <Grid columns={3} gap="content">
      <Card>
        <Text>12 open</Text>
      </Card>
      <Card>
        <Text>4 late</Text>
      </Card>
      <Card>
        <Text>31 done</Text>
      </Card>
    </Grid>
  ),
};

export const FieldsSideBySide: Story = {
  render: () => (
    <Grid columns={{ base: 1, sm: 2 }} gap="fields">
      <Field label="First name" />
      <Field label="Last name" />
    </Grid>
  ),
};
