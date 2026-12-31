import { Button, toast, Toaster } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SaveAndArchive } from "./examples/basic";

const meta = {
  title: "Feedback/Toaster",
  component: Toaster,
  // The docs page has the Playground's. Alone, each story needs one.
  decorators: [
    (Story, { viewMode, name }) => (
      <>
        <Story />
        {viewMode === "story" && name !== "In An App" && <Toaster />}
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

/** Not on the docs page: it brings a second `Toaster`. */
export const InAnApp: Story = { tags: ["!autodocs"], render: () => <SaveAndArchive restore={() => {}} /> };

export const Success: Story = {
  render: () => (
    <Button appearance="secondary" onPress={() => toast("Project saved")}>
      Save
    </Button>
  ),
};

export const WithUndo: Story = {
  render: () => (
    <Button appearance="secondary" onPress={() => toast("Project archived", { tone: "info", action: { label: "Undo", onPress: () => {} } })}>
      Archive
    </Button>
  ),
};

export const Warning: Story = {
  render: () => (
    <Button appearance="secondary" onPress={() => toast("2 of 40 rows were skipped", { tone: "warning", description: "They had no name." })}>
      Import
    </Button>
  ),
};

export const Danger: Story = {
  render: () => (
    <Button appearance="secondary" onPress={() => toast("We couldn't send the invite", { tone: "danger", description: "Check the address and try again." })}>
      Invite
    </Button>
  ),
};
