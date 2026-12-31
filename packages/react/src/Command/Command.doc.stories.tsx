import { Card, Command } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CommandButton } from "./examples/dialog";
import { QuickActions } from "./examples/inline";

const meta = {
  title: "Navigation/Command",
  component: Command,
} satisfies Meta<typeof Command>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const InDialog: Story = { render: () => <CommandButton onRun={() => {}} /> };

export const Inline: Story = { render: () => <QuickActions onRun={() => {}} /> };

export const PickOne: Story = {
  render: () => (
    <Card padding={0} maxWidth="sm">
      <Command
        aria-label="Theme"
        items={[
          {
            title: "Theme",
            selectionMode: "single",
            defaultValue: ["light"],
            items: [
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
            ],
          },
        ]}
      />
    </Card>
  ),
};

export const PickSeveral: Story = {
  render: () => (
    <Card padding={0} maxWidth="sm">
      <Command
        aria-label="Columns"
        items={[
          {
            title: "Columns",
            selectionMode: "multiple",
            defaultValue: ["owner"],
            items: [
              { label: "Owner", value: "owner" },
              { label: "Size", value: "size" },
            ],
          },
        ]}
      />
    </Card>
  ),
};

export const Deleting: Story = {
  render: () => (
    <Card padding={0} maxWidth="sm">
      <Command
        aria-label="Project actions"
        items={[
          { label: "Rename", shortcut: "Ctrl+R" },
          { label: "Delete project", tone: "danger" },
        ]}
      />
    </Card>
  ),
};
