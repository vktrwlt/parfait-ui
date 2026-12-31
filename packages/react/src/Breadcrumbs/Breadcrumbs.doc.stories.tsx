import { Breadcrumbs } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectPath } from "./examples/basic";

const meta = {
  title: "Navigation/Breadcrumbs",
  component: Breadcrumbs,
  // A page has one, so each example is a page of its own.
  tags: ["alone"],
} satisfies Meta<typeof Breadcrumbs>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <ProjectPath /> };

export const ManyLevels: Story = {
  render: () => (
    <Breadcrumbs
      items={[
        { label: "Home", href: "/" },
        { label: "Projects", href: "/projects" },
        { label: "Harbor", href: "/projects/harbor" },
        { label: "Files", href: "/projects/harbor/files" },
        { label: "Plans", href: "/projects/harbor/files/plans" },
        { label: "Ground floor, final version" },
      ]}
    />
  ),
};
