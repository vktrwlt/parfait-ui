import { Box, Grid, ScrollArea, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReleaseNotes } from "./examples/basic";

const meta = {
  title: "Layout/ScrollArea",
  component: ScrollArea,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ScrollArea>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const LongText: Story = {
  render: () => <ReleaseNotes notes={Array.from({ length: 12 }, (_, i) => `Change ${i + 1}: lists load faster and keep their place.`)} />,
};

export const Sizes: Story = {
  render: () => (
    <Grid columns={{ base: 1, md: 3 }} align="start">
      <Box border="default" radius="surface">
        <ScrollArea size="sm" aria-label="Changes, sm">
          <Stack padding={4}>
            {Array.from({ length: 16 }, (_, i) => (
              <Text key={i}>Change {i + 1}</Text>
            ))}
          </Stack>
        </ScrollArea>
      </Box>
      <Box border="default" radius="surface">
        <ScrollArea size="md" aria-label="Changes, md">
          <Stack padding={4}>
            {Array.from({ length: 16 }, (_, i) => (
              <Text key={i}>Change {i + 1}</Text>
            ))}
          </Stack>
        </ScrollArea>
      </Box>
      <Box border="default" radius="surface">
        <ScrollArea size="lg" aria-label="Changes, lg">
          <Stack padding={4}>
            {Array.from({ length: 16 }, (_, i) => (
              <Text key={i}>Change {i + 1}</Text>
            ))}
          </Stack>
        </ScrollArea>
      </Box>
    </Grid>
  ),
};
