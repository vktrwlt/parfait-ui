import { Button, Form, MultiSelect } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TeamsSelect } from "./examples/basic";

const meta = {
  title: "Inputs/MultiSelect",
  component: MultiSelect,
} satisfies Meta<typeof MultiSelect>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Groups: Story = { render: () => <TeamsSelect /> };

import { LabelsSelect } from "./examples/controlled";

export const Controlled: Story = { render: () => <LabelsSelect labels={["Bug", "Design", "Urgent", "Needs a second pair of eyes"]} /> };

/** Submitted empty: the browser's message shows in our style. */
export const Required: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <TeamsSelect isRequired />
    </Form>
  ),
};

export const Simple: Story = {
  render: () => (
    <MultiSelect
      label="Teams"
      defaultValue={["design"]}
      placeholder="Pick teams"
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
        { value: "support", label: "Support" },
      ]}
    />
  ),
};

export const Invalid: Story = {
  render: () => (
    <MultiSelect
      label="Teams"
      isInvalid
      defaultValue={["design", "sales", "support"]}
      placeholder="Pick teams"
      errorMessage="Pick two teams at most."
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
        { value: "support", label: "Support" },
      ]}
    />
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <MultiSelect
      label="Teams"
      isReadOnly
      defaultValue={["design", "sales"]}
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
      ]}
    />
  ),
};

export const Disabled: Story = {
  render: () => (
    <MultiSelect
      label="Teams"
      isDisabled
      defaultValue={["design"]}
      placeholder="Pick teams"
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
        { value: "support", label: "Support" },
      ]}
    />
  ),
};
