import { Menubar } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EditorMenus } from "./examples/basic";

const meta = {
  title: "Navigation/Menubar",
  component: Menubar,
} satisfies Meta<typeof Menubar>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <EditorMenus onSave={() => {}} onPanels={() => {}} /> };

export const WithPicks: Story = {
  render: () => (
    <Menubar
      aria-label="Drawing"
      items={[
        { label: "File", items: [{ label: "Save", shortcut: "Ctrl+S" }] },
        {
          label: "View",
          items: [
            {
              title: "Show",
              selectionMode: "multiple",
              defaultValue: ["grid"],
              items: [
                { label: "Grid", value: "grid" },
                { label: "Rulers", value: "rulers" },
              ],
            },
          ],
        },
      ]}
    />
  ),
};
