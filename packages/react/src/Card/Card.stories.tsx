import { Button, Card, Heading, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Card.doc.stories";

const meta = {
  title: "Layout/Card",
  component: Card,
} satisfies Meta<typeof Card>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Card", {
  args: { direction: "Not set", gap: "Not set", maxWidth: "sm" },
  off: { children: "it holds anything." },
  render: (props) => (
    <Card {...props}>
      <Heading level={3}>Harbor</Heading>
      <Text>Moves the booking pages to the new design.</Text>
      <Button>Open</Button>
    </Card>
  ),
});

export const Direction = grouped(doc, "Card", "Direction");
export const Surface = grouped(doc, "Card", "Surface");
export const Content = grouped(doc, "Card", "Content");
