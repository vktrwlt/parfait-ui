import { Avatar, Button, Item } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PeopleItems } from "./examples/list";
import { ProjectLinks } from "./examples/links";
import { ReportItems } from "./examples/pressable";

const meta = {
  title: "Data display/Item",
  component: Item,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Item>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const List: Story = { render: () => <PeopleItems onRemove={() => {}} /> };

export const Links: Story = { render: () => <ProjectLinks /> };

export const PressableList: Story = { render: () => <ReportItems onOpen={() => {}} /> };

export const Outline: Story = {
  render: () => (
    <Item
      appearance="outline"
      title="Calendar"
      actions={
        <Button size="sm" appearance="secondary">
          Disconnect
        </Button>
      }
    >
      Connected as ana@example.com
    </Item>
  ),
};

export const WithMedia: Story = {
  render: () => (
    <Item title="Ana Silva" media={<Avatar name="Ana Silva" isDecorative />}>
      Owner
    </Item>
  ),
};
