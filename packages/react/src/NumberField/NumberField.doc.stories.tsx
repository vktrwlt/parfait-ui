import { Button, Form, NumberField } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { OrderFields } from "./examples/basic";

const meta = {
  title: "Inputs/NumberField",
  component: NumberField,
} satisfies Meta<typeof NumberField>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const CountAndPrice: Story = { render: () => <OrderFields /> };

/** Submitted empty, and switched off. */
export const Required: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <OrderFields />
      <NumberField label="Old seats" isDisabled defaultValue={3} />
    </Form>
  ),
};

export const Limits: Story = {
  render: () => <NumberField label="Guests" defaultValue={2} minValue={1} maxValue={8} description="1 to 8." />,
};

export const Currency: Story = {
  render: () => <NumberField label="Budget" defaultValue={1200} formatOptions={{ style: "currency", currency: "EUR" }} />,
};

export const Percent: Story = {
  render: () => <NumberField label="Discount" defaultValue={0.2} step={0.05} formatOptions={{ style: "percent" }} />,
};

export const Invalid: Story = {
  render: () => <NumberField label="Guests" isInvalid defaultValue={40} errorMessage="The room holds 30 people." />,
};

export const ReadOnly: Story = {
  render: () => <NumberField label="Seats in your plan" isReadOnly defaultValue={12} />,
};

export const Disabled: Story = {
  render: () => <NumberField label="Seats" isDisabled defaultValue={3} />,
};
