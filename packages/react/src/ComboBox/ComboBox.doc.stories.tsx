import { Button, ComboBox, Form } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CityField } from "./examples/basic";

const meta = {
  title: "Inputs/ComboBox",
  component: ComboBox,
} satisfies Meta<typeof ComboBox>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

const cities = ["Lisbon", "London", "Taipei", "Toronto", "Porto"].map((name) => ({ id: name.toLowerCase(), name }));

export const Default: Story = { render: () => <CityField cities={cities} /> };

/** Submitted empty: the browser's message shows in our style. */
export const Required: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <CityField isRequired cities={cities} />
    </Form>
  ),
};

export const Groups: Story = {
  render: () => (
    <ComboBox
      label="City"
      options={[
        {
          title: "Europe",
          options: [
            { value: "lisbon", label: "Lisbon" },
            { value: "porto", label: "Porto" },
          ],
        },
        { title: "Asia", options: [{ value: "taipei", label: "Taipei" }] },
      ]}
    />
  ),
};

export const CustomValue: Story = {
  render: () => (
    <ComboBox
      label="City"
      allowsCustomValue
      description="Pick one, or type your own."
      options={[
        { value: "lisbon", label: "Lisbon" },
        { value: "taipei", label: "Taipei" },
        { value: "toronto", label: "Toronto" },
      ]}
    />
  ),
};

export const Invalid: Story = {
  render: () => (
    <ComboBox
      label="City"
      isInvalid
      defaultValue="taipei"
      errorMessage="We don't deliver to Taipei yet. Pick another city."
      options={[
        { value: "lisbon", label: "Lisbon" },
        { value: "taipei", label: "Taipei" },
        { value: "toronto", label: "Toronto" },
      ]}
    />
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <ComboBox
      label="City"
      isReadOnly
      defaultValue="lisbon"
      options={[
        { value: "lisbon", label: "Lisbon" },
        { value: "taipei", label: "Taipei" },
      ]}
    />
  ),
};

export const Disabled: Story = {
  render: () => (
    <ComboBox
      label="City"
      isDisabled
      defaultValue="lisbon"
      options={[
        { value: "lisbon", label: "Lisbon" },
        { value: "taipei", label: "Taipei" },
        { value: "toronto", label: "Toronto" },
      ]}
    />
  ),
};
