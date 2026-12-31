import { Box, Heading, Stack } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Outline } from "./examples/basic";

const meta = {
  title: "Text/Heading",
  component: Heading,
} satisfies Meta<typeof Heading>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Levels: Story = { render: () => <Outline /> };

export const AllLevels: Story = {
  render: () => (
    <Stack>
      {([1, 2, 3, 4, 5, 6] as const).map((level) => (
        <Heading key={level} level={level}>
          Level {level}
        </Heading>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Stack>
      <Heading level={2} size="headline">
        Projects
      </Heading>
      <Heading level={2} size="titleLarge">
        Notifications
      </Heading>
      <Heading level={2} size="title">
        Weekly summary
      </Heading>
      <Heading level={2} size="titleSmall">
        Email
      </Heading>
      <Heading level={2} size="label">
        Quiet hours
      </Heading>
    </Stack>
  ),
};

export const Display: Story = {
  render: () => (
    <Stack>
      <Heading level={2} size="displayLarge">
        Plan the move
      </Heading>
      <Heading level={2} size="display">
        Everyone knows what to do
      </Heading>
      <Heading level={2} size="displaySmall">
        Lists that share themselves
      </Heading>
    </Stack>
  ),
};

export const Truncated: Story = {
  render: () => (
    <Box style={{ width: 260 }}>
      <Heading level={3} truncate>
        Harbor rebuild, phase two, final version
      </Heading>
    </Box>
  ),
};
