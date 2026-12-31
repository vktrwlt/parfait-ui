import { Button, Field, Form } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotesField } from "./examples/text-area";

const meta = {
  title: "Inputs/Field",
  component: Field,
  argTypes: {
    isRequired: { control: "boolean" },
    isInvalid: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Field label="Email" {...args} placeholder="you@example.com" description="We only use this to sign you in." errorMessage="Enter a full email address." />
  ),
} satisfies Meta<typeof Field>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { defaultValue: "sam@example.com" } };

export const Required: Story = { args: { isRequired: true } };

export const Invalid: Story = { args: { isInvalid: true, defaultValue: "sam@" } };

export const Disabled: Story = { args: { isDisabled: true } };

/** `isInvalid={false}` still lets the browser's own checks run. */
export const NotInvalid: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Save name</Button>}>
      <Field label="Name" isRequired isInvalid={false} />
    </Form>
  ),
};

export const TextArea: Story = { render: () => <NotesField /> };

import { TypedFields } from "./examples/types";

export const Types: Story = { render: () => <TypedFields /> };

import { SiteFields } from "./examples/add-ons";

export const AddOns: Story = { render: () => <SiteFields /> };

export const ReadOnly: Story = {
  render: () => <Field label="Invoice number" isReadOnly defaultValue="INV-104" />,
};
