import { Carousel } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { OfficePhotos } from "./examples/basic";
import { StoryCards } from "./examples/cards";

const meta = {
  title: "Data display/Carousel",
  component: Carousel,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Carousel>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

const photos = [
  {
    src: "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20640%20360'%3E%3Crect%20width%3D'640'%20height%3D'360'%20fill%3D'%238fc7bd'%2F%3E%3Ccircle%20cx%3D'480'%20cy%3D'110'%20r%3D'46'%20fill%3D'%23fff'%20opacity%3D'.7'%2F%3E%3Cpath%20d%3D'M0%20300L170%20150L300%20260L430%20180L640%20320V360H0Z'%20fill%3D'%23007a62'%2F%3E%3C%2Fsvg%3E",
    alt: "Harbor seen from the window",
  },
  {
    src: "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20640%20360'%3E%3Crect%20width%3D'640'%20height%3D'360'%20fill%3D'%23f3c9a9'%2F%3E%3Ccircle%20cx%3D'480'%20cy%3D'110'%20r%3D'46'%20fill%3D'%23fff'%20opacity%3D'.7'%2F%3E%3Cpath%20d%3D'M0%20300L170%20150L300%20260L430%20180L640%20320V360H0Z'%20fill%3D'%23b4552a'%2F%3E%3C%2Fsvg%3E",
    alt: "Desert seen from the window",
  },
  {
    src: "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20640%20360'%3E%3Crect%20width%3D'640'%20height%3D'360'%20fill%3D'%23b3cdf0'%2F%3E%3Ccircle%20cx%3D'480'%20cy%3D'110'%20r%3D'46'%20fill%3D'%23fff'%20opacity%3D'.7'%2F%3E%3Cpath%20d%3D'M0%20300L170%20150L300%20260L430%20180L640%20320V360H0Z'%20fill%3D'%232f5fa8'%2F%3E%3C%2Fsvg%3E",
    alt: "Hills seen from the window",
  },
];

export const OneAtATime: Story = { render: () => <OfficePhotos photos={photos} /> };

export const Cards: Story = { render: () => <StoryCards /> };
