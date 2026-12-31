import { Button, Empty } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NoProjects } from "./examples/basic";

const meta = {
  title: "Data display/Empty",
  component: Empty,
} satisfies Meta<typeof Empty>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const FirstUse: Story = { render: () => <NoProjects onCreate={() => {}} /> };

export const NoResults: Story = {
  render: () => (
    <Empty title="No projects match" actions={<Button appearance="secondary">Clear filters</Button>}>
      Try another word, or fewer filters.
    </Empty>
  ),
};

export const AllDone: Story = {
  render: () => <Empty title="You're all caught up">New messages appear here.</Empty>,
};
