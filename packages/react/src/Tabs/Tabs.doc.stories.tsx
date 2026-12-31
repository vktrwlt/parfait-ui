import { Tabs } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectTabs } from "./examples/basic";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Tabs>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <ProjectTabs /> };

/** Too many to fit: the row scrolls, with arrows. */
export const Many: Story = {
  render: () => {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September"];
    return (
      <Tabs
        aria-label="Months"
        style={{ width: 320, maxWidth: "100%" }}
        items={months.map((month) => ({ value: month, label: month, content: `What happened in ${month}.` }))}
      />
    );
  },
};

export const DisabledTab: Story = {
  render: () => (
    <Tabs
      aria-label="Project"
      items={[
        { value: "plan", label: "Plan", content: "Starts in January." },
        { value: "files", label: "Files", content: "Three files." },
        { value: "history", label: "History", isDisabled: true, content: "Nothing yet." },
      ]}
    />
  ),
};
