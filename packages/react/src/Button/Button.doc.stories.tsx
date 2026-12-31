import { IconPlus } from "@parfait-ui/icons";
import { Button, Stack } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const meta = {
  title: "Inputs/Button",
  component: Button,
  args: { children: "Save changes", onPress: fn() },
  argTypes: {
    appearance: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    isDisabled: { control: "boolean" },
    isPending: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = { args: { appearance: "secondary" } };

export const Ghost: Story = { args: { appearance: "ghost" } };

export const Danger: Story = { args: { appearance: "danger", children: "Delete" } };

export const Disabled: Story = { args: { isDisabled: true } };

export const Pending: Story = { args: { isPending: true } };

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap="inline" wrap>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </Stack>
  ),
};

// An element, not a component, so the code under the example shows it.
const plus = <IconPlus />;

export const WithIcon: Story = {
  render: (args) => (
    <Stack direction="row" gap="inline" wrap>
      <Button {...args}>{plus} Add item</Button>
      <Button {...args} appearance="secondary" aria-label="Add item">
        {plus}
      </Button>
    </Stack>
  ),
};
