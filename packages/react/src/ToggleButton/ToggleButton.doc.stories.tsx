import { Stack, ToggleButton } from "@parfait-ui/react";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FavoriteButton } from "./examples/basic";

const meta = {
  title: "Inputs/ToggleButton",
  component: ToggleButton,
} satisfies Meta<typeof ToggleButton>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const WithIcon: Story = {
  render: function Render() {
    const [on, setOn] = useState(false);
    return <FavoriteButton isFavorite={on} onChange={setOn} />;
  },
};

export const Selected: Story = {
  render: () => (
    <Stack direction="row" gap="inline" wrap>
      <ToggleButton defaultSelected>Pin</ToggleButton>
      <ToggleButton appearance="ghost" defaultSelected>
        Bold
      </ToggleButton>
    </Stack>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Stack direction="row" gap="inline" wrap>
      <ToggleButton isDisabled>Off</ToggleButton>
      <ToggleButton isDisabled defaultSelected>
        On
      </ToggleButton>
    </Stack>
  ),
};

export const Secondary: Story = {
  render: () => <ToggleButton defaultSelected>Pin</ToggleButton>,
};

export const Ghost: Story = {
  render: () => (
    <ToggleButton appearance="ghost" defaultSelected>
      Bold
    </ToggleButton>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <ToggleButton size="sm">Small</ToggleButton>
      <ToggleButton size="md">Medium</ToggleButton>
      <ToggleButton size="lg">Large</ToggleButton>
    </Stack>
  ),
};
