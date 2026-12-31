import { Button, FileField, Form } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Attachments } from "./examples/basic";

const meta = {
  title: "Inputs/FileField",
  component: FileField,
} satisfies Meta<typeof FileField>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const SeveralFiles: Story = { render: () => <Attachments /> };

export const ReadOnly: Story = {
  render: () => <FileField label="Contract" isReadOnly fileNames={["lease-2026.pdf", "floor-plan.png"]} />,
};

export const Disabled: Story = { render: () => <Attachments isDisabled /> };

/** Submitted empty: the browser's message shows in our style. */
export const Required: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <Attachments isRequired />
    </Form>
  ),
};

export const OneFile: Story = {
  render: () => <FileField label="Contract" accept={["application/pdf"]} description="One PDF." />,
};

export const Invalid: Story = {
  render: () => <FileField label="Contract" isInvalid errorMessage="That file is larger than 10 MB. Pick a smaller one." />,
};
