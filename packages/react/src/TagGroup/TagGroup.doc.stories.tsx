import { TagGroup } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ActiveFilters } from "./examples/basic";

const meta = {
  title: "Data display/TagGroup",
  component: TagGroup,
} satisfies Meta<typeof TagGroup>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

const items = (...labels: string[]) => labels.map((label) => ({ value: label, label }));

export const Removable: Story = { render: () => <ActiveFilters /> };

export const ReadOnly: Story = { render: () => <TagGroup aria-label="Topics" items={items("Travel", "Food", "Portugal")} /> };

export const WithDescription: Story = {
  render: () => <TagGroup label="Skills" description="Shown on your profile." items={items("Research", "Prototyping", "Writing")} onRemove={() => {}} />,
};

export const Empty: Story = { render: () => <TagGroup label="Filters" items={[]} emptyMessage="No filters, so everything is shown" /> };

export const LongText: Story = {
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <TagGroup
        label="Topics"
        items={items("Travel", "Food and drink", "A very long topic that somebody typed in without stopping", "Portugal", "Trains", "Weekends")}
        onRemove={() => {}}
      />
    </div>
  ),
};
