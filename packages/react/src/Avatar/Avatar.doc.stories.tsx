import { Avatar, Stack } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { People } from "./examples/basic";
import { Account } from "./examples/menu";
import { photo } from "../../../../apps/storybook/utils/playground";

const meta = {
  title: "Data display/Avatar",
  component: Avatar,
} satisfies Meta<typeof Avatar>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const WithName: Story = { render: () => <People photo={photo} /> };

export const Photo: Story = {
  render: () => <Avatar name="Ana Ruiz" src={photo} />,
};

export const Initials: Story = {
  render: () => <Avatar name="Ana Ruiz" />,
};

export const InAButton: Story = { render: () => <Account /> };

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <Avatar name="Ana Ruiz" size="sm" />
      <Avatar name="Ana Ruiz" size="md" />
      <Avatar name="Ana Ruiz" size="lg" />
    </Stack>
  ),
};
