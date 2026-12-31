import { RadioGroup } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Delivery } from "./examples/basic";
import { Visibility } from "./examples/descriptions";

const meta = {
  title: "Inputs/RadioGroup",
  component: RadioGroup,
} satisfies Meta<typeof RadioGroup>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <Delivery /> };

export const Descriptions: Story = { render: () => <Visibility /> };

export const Required: Story = {
  render: () => (
    <RadioGroup
      label="Plan"
      isRequired
      description="You can change it later."
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
};

export const Invalid: Story = {
  render: () => (
    <RadioGroup
      label="Plan"
      isInvalid
      errorMessage="Pick a plan to go on."
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <RadioGroup
      label="Plan"
      isReadOnly
      defaultValue="team"
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup
      label="Plan"
      isDisabled
      defaultValue="team"
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
};

export const DisabledOption: Story = {
  render: () => (
    <RadioGroup
      label="Delivery"
      defaultValue="post"
      options={[
        { value: "post", label: "Post" },
        { value: "pickup", label: "Pick up", isDisabled: true, description: "Closed until January" },
      ]}
    />
  ),
};
