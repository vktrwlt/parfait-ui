import { Box, ProgressBar } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Uploads } from "./examples/basic";

const meta = {
  title: "Feedback/ProgressBar",
  component: ProgressBar,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ProgressBar>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Together: Story = { render: () => <Uploads /> };

export const Percentage: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <ProgressBar label="Uploading photo.png" value={64} />
    </Box>
  ),
};

export const OwnWords: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <ProgressBar label="Copying files" value={3} maxValue={8} valueLabel="3 of 8" />
    </Box>
  ),
};

export const Indeterminate: Story = {
  render: () => (
    <Box style={{ width: 280 }}>
      <ProgressBar label="Getting ready" isIndeterminate />
    </Box>
  ),
};
