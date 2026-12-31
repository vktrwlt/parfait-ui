import { SearchField } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectSearch } from "./examples/basic";

const meta = {
  title: "Inputs/SearchField",
  component: SearchField,
} satisfies Meta<typeof SearchField>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

const projects = ["Harbor", "Lantern", "Orchard", "Harvest"];

export const Filter: Story = { render: () => <ProjectSearch projects={projects} /> };

export const Typed: Story = { render: () => <ProjectSearch projects={projects} initial="har" /> };

export const WithoutLabel: Story = {
  render: () => <SearchField aria-label="Search everything" placeholder="Search" />,
};

export const WithDescription: Story = {
  render: () => <SearchField label="Search customers" placeholder="Name or city" description="Names, cities and order numbers." />,
};

export const Invalid: Story = {
  render: () => <SearchField label="Search customers" isInvalid defaultValue="a" errorMessage="Type at least 3 letters." />,
};

export const ReadOnly: Story = {
  render: () => <SearchField label="Search customers" isReadOnly defaultValue="Lisbon" />,
};

export const Disabled: Story = {
  render: () => <SearchField label="Search customers" isDisabled placeholder="Name or city" />,
};
