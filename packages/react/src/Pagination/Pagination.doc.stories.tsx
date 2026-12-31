import { Pagination } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectPages } from "./examples/basic";
import { ArticlePages } from "./examples/links";

const meta = {
  title: "Navigation/Pagination",
  component: Pagination,
  // A page has one, so each example is a page of its own.
  tags: ["alone"],
} satisfies Meta<typeof Pagination>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Buttons: Story = { render: () => <ProjectPages pageCount={12} defaultPage={6} /> };

export const Few: Story = { render: () => <ProjectPages pageCount={3} /> };

export const Links: Story = { render: () => <ArticlePages page={2} /> };
