import { Box, Image, Stack } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlaceCard } from "./examples/basic";
import { photo } from "../../../../apps/storybook/utils/playground";

const meta = {
  title: "Data display/Image",
  component: Image,
} satisfies Meta<typeof Image>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const InACard: Story = { render: () => <PlaceCard photo={photo} /> };

export const Ratios: Story = {
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <Box style={{ width: 140 }}>
        <Image src={photo} alt="Sunset over the sea" ratio="square" />
      </Box>
      <Box style={{ width: 140 }}>
        <Image src={photo} alt="Sunset over the sea" ratio="landscape" />
      </Box>
      <Box style={{ width: 140 }}>
        <Image src={photo} alt="Sunset over the sea" ratio="wide" />
      </Box>
      <Box style={{ width: 140 }}>
        <Image src={photo} alt="Sunset over the sea" ratio="portrait" />
      </Box>
    </Stack>
  ),
};

export const Cover: Story = {
  render: () => (
    <Box style={{ width: 140 }}>
      <Image src={photo} alt="Sunset over the sea" ratio="square" fit="cover" />
    </Box>
  ),
};

export const Contain: Story = {
  render: () => (
    <Box style={{ width: 140 }}>
      <Image src={photo} alt="Sunset over the sea" ratio="square" fit="contain" />
    </Box>
  ),
};
