import { Field, Fieldset } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddressFields } from "./examples/basic";

const meta = {
  title: "Inputs/Fieldset",
  component: Fieldset,
} satisfies Meta<typeof Fieldset>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <AddressFields /> };

export const WithDescription: Story = {
  render: () => (
    <Fieldset legend="Emergency contact" description="We only call them if we can't reach you.">
      <Field label="Name" />
      <Field label="Phone" type="tel" />
    </Fieldset>
  ),
};
