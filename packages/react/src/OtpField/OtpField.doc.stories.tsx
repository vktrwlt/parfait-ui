import { OtpField } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeField } from "./examples/basic";

const meta = {
  title: "Inputs/OtpField",
  component: OtpField,
} satisfies Meta<typeof OtpField>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <CodeField /> };

export const Filled: Story = { render: () => <CodeField defaultValue="482" /> };

export const WithError: Story = { render: () => <CodeField defaultValue="482913" error="That code has expired. Ask for a new one." /> };

export const ReadOnly: Story = {
  render: () => <OtpField label="Your booking code" isReadOnly defaultValue="482913" />,
};

export const Disabled: Story = { render: () => <CodeField isDisabled defaultValue="482913" /> };

export const Letters: Story = {
  render: () => <OtpField label="Recovery code" allowsLetters length={8} />,
};
