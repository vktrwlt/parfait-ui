import { Button, CheckboxGroup, Form } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotifyBy } from "./examples/basic";

const meta = {
  title: "Inputs/CheckboxGroup",
  component: CheckboxGroup,
} satisfies Meta<typeof CheckboxGroup>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <NotifyBy /> };

/** Submitted empty: the browser's message shows in our style. */
export const Required: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <NotifyBy isRequired />
    </Form>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <CheckboxGroup
      label="Notify me by"
      description="You can change this later."
      options={[
        { value: "email", label: "Email" },
        { value: "text", label: "Text message" },
      ]}
    />
  ),
};

export const Invalid: Story = {
  render: () => (
    <CheckboxGroup
      label="Notify me by"
      isInvalid
      errorMessage="Pick at least one, so we can reach you."
      options={[
        { value: "email", label: "Email" },
        { value: "text", label: "Text message" },
      ]}
    />
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <CheckboxGroup
      label="Notify me by"
      isReadOnly
      defaultValue={["email"]}
      options={[
        { value: "email", label: "Email" },
        { value: "text", label: "Text message" },
      ]}
    />
  ),
};

export const Disabled: Story = {
  render: () => (
    <CheckboxGroup
      label="Notify me by"
      isDisabled
      defaultValue={["email"]}
      options={[
        { value: "email", label: "Email" },
        { value: "text", label: "Text message" },
      ]}
    />
  ),
};
