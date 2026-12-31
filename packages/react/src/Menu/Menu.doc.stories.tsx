import { IconEllipsis } from "@parfait-ui/icons";
import { Button, Item, Menu } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectMenu } from "./examples/basic";

const meta = {
  title: "Navigation/Menu",
  component: Menu,
} satisfies Meta<typeof Menu>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Actions: Story = { render: () => <ProjectMenu onRename={() => {}} onDelete={() => {}} /> };

import { ViewMenu } from "./examples/groups";

export const Groups: Story = { render: () => <ViewMenu onSort={() => {}} onColumns={() => {}} /> };

export const PickOne: Story = {
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">Sort</Button>}
      items={[
        {
          title: "Sort by",
          selectionMode: "single",
          defaultValue: ["name"],
          items: [
            { label: "Name", value: "name" },
            { label: "Last change", value: "date" },
          ],
        },
      ]}
    />
  ),
};

export const PickSeveral: Story = {
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">Columns</Button>}
      items={[
        {
          title: "Show",
          selectionMode: "multiple",
          defaultValue: ["owner"],
          items: [
            { label: "Owner", value: "owner" },
            { label: "Size", value: "size" },
          ],
        },
      ]}
    />
  ),
};

export const Shortcuts: Story = {
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">Edit</Button>}
      items={[
        { label: "Copy", shortcut: "Ctrl+C" },
        { label: "Paste", shortcut: "Ctrl+V" },
      ]}
    />
  ),
};

export const Submenu: Story = {
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">More</Button>}
      items={[{ label: "Rename" }, { label: "Share", items: [{ label: "Copy link" }, { label: "Send by email" }] }]}
    />
  ),
};

export const DangerSubmenu: Story = {
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">Project</Button>}
      items={[
        { label: "Share", items: [{ label: "Copy link" }, { label: "Send by email" }] },
        "separator",
        {
          label: "Delete",
          tone: "danger",
          items: [
            { label: "In 30 days", tone: "danger" },
            { label: "Now", tone: "danger" },
          ],
        },
      ]}
    />
  ),
};

const dots = <IconEllipsis />;

export const ThreeDots: Story = {
  render: () => (
    <Item
      appearance="outline"
      title="Harbor"
      actions={
        <Menu
          trigger={
            <Button appearance="ghost" aria-label="Actions for Harbor">
              {dots}
            </Button>
          }
          items={[{ label: "Rename" }, "separator", { label: "Delete", tone: "danger" }]}
        />
      }
    >
      Changed today
    </Item>
  ),
};

export const DisabledItem: Story = {
  render: () => (
    <Menu trigger={<Button appearance="secondary">Page</Button>} items={[{ label: "Copy" }, { label: "Move, once it is saved", isDisabled: true }]} />
  ),
};
