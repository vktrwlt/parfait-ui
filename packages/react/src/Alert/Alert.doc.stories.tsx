import { Alert, Button } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Messages } from "./examples/basic";

const meta = {
  title: "Feedback/Alert",
  component: Alert,
} satisfies Meta<typeof Alert>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const AllTones: Story = { render: () => <Messages /> };

export const Info: Story = {
  render: () => <Alert title="Planned update">The site will be read-only on Sunday morning.</Alert>,
};

export const Success: Story = {
  render: () => (
    <Alert tone="success" title="Import finished">
      240 people were added to Harbor.
    </Alert>
  ),
};

export const Warning: Story = {
  render: () => (
    <Alert tone="warning" title="Your trial ends in 3 days">
      Add a card to keep your projects.
    </Alert>
  ),
};

export const Danger: Story = {
  render: () => (
    <Alert tone="danger" title="We couldn't save your changes">
      Check your connection and try again.
    </Alert>
  ),
};

export const WithActions: Story = {
  render: () => (
    <Alert
      tone="danger"
      title="We couldn't save your changes"
      actions={
        <Button size="sm" appearance="secondary">
          Try again
        </Button>
      }
    >
      Your last changes are only on this device.
    </Alert>
  ),
};

export const WithoutTitle: Story = {
  render: () => <Alert tone="success">Your changes are saved.</Alert>,
};
