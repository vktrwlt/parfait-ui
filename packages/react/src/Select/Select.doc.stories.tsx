import { Select } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RoleSelect } from "./examples/basic";
import { CountrySelect } from "./examples/controlled";

const meta = {
  title: "Inputs/Select",
  component: Select,
} satisfies Meta<typeof Select>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const StartingValue: Story = { render: () => <RoleSelect /> };

export const Controlled: Story = {
  render: () => (
    <CountrySelect
      countries={[
        { code: "pt", name: "Portugal" },
        { code: "tw", name: "Taiwan" },
        { code: "ca", name: "Canada" },
      ]}
    />
  ),
};

export const Groups: Story = {
  render: () => (
    <Select
      label="Role"
      defaultValue="viewer"
      options={[
        {
          title: "Members",
          options: [
            { value: "viewer", label: "Can view" },
            { value: "editor", label: "Can edit" },
          ],
        },
        { title: "Company", options: [{ value: "billing", label: "Billing" }] },
      ]}
    />
  ),
};

export const WithDescription: Story = {
  render: () => (
    <Select
      label="Role"
      defaultValue="viewer"
      description="You can change it later."
      options={[
        { value: "viewer", label: "Can view" },
        { value: "editor", label: "Can edit" },
        { value: "owner", label: "Owner" },
      ]}
    />
  ),
};

export const Invalid: Story = {
  render: () => (
    <Select
      label="Role"
      isInvalid
      defaultValue="owner"
      errorMessage="A project can have only one owner."
      options={[
        { value: "viewer", label: "Can view" },
        { value: "editor", label: "Can edit" },
        { value: "owner", label: "Owner" },
      ]}
    />
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <Select
      label="Role"
      isReadOnly
      defaultValue="editor"
      options={[
        { value: "viewer", label: "Can view" },
        { value: "editor", label: "Can edit" },
      ]}
    />
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select
      label="Role"
      isDisabled
      defaultValue="editor"
      options={[
        { value: "viewer", label: "Can view" },
        { value: "editor", label: "Can edit" },
        { value: "owner", label: "Owner" },
      ]}
    />
  ),
};
