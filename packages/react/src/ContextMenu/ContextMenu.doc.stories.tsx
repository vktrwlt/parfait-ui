import { Card, ContextMenu, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectCard } from "./examples/basic";

const meta = {
  title: "Navigation/ContextMenu",
  component: ContextMenu,
} satisfies Meta<typeof ContextMenu>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const OnACard: Story = { render: () => <ProjectCard onRename={() => {}} onDelete={() => {}} /> };

export const Groups: Story = {
  render: () => (
    <ContextMenu
      aria-label="Harbor.pdf"
      items={[
        { title: "File", items: [{ label: "Open" }, { label: "Download" }] },
        { title: "Share", items: [{ label: "Copy link" }] },
      ]}
    >
      <Card>
        <Text>Harbor.pdf</Text>
      </Card>
    </ContextMenu>
  ),
};
