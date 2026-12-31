import { Box, Slider } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SoundSettings } from "./examples/basic";

const meta = {
  title: "Inputs/Slider",
  component: Slider,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Slider>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <SoundSettings /> };

export const ReadOnly: Story = {
  render: () => <Slider label="Volume" isReadOnly defaultValue={40} />,
};

export const Disabled: Story = { render: () => <SoundSettings isDisabled /> };

export const Steps: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Slider label="Text size" defaultValue={16} minValue={12} maxValue={24} step={4} />
    </Box>
  ),
};

export const Units: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <Slider label="Distance" defaultValue={5} minValue={1} maxValue={50} formatOptions={{ style: "unit", unit: "kilometer" }} />
    </Box>
  ),
};
