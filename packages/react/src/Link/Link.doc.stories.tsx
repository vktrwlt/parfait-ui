import { Link } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Terms } from "./examples/basic";

const meta = {
  title: "Text/Link",
  component: Link,
} satisfies Meta<typeof Link>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const InASentence: Story = { render: () => <Terms /> };

export const Alone: Story = {
  render: () => <Link href="/projects">See all projects</Link>,
};

export const Disabled: Story = {
  render: () => (
    <Link isDisabled href="/reports">
      Reports
    </Link>
  ),
};
