import { Card, Carousel, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Carousel.doc.stories";

const meta = {
  title: "Data display/Carousel",
  component: Carousel,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Carousel>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Carousel", {
  args: { "aria-label": "Customer stories" },
  render: (props) => (
    <Carousel
      aria-label="Customer stories"
      {...props}
      items={["Harbor", "Quay", "Lighthouse", "Pier", "Marina"].map((name) => (
        <Card key={name} gap="title">
          <Text weight="bold">{name}</Text>
          <Text color="muted">How they halved the time to plan.</Text>
        </Card>
      ))}
    />
  ),
});

export const Slides = grouped(doc, "Carousel", "Slides");
