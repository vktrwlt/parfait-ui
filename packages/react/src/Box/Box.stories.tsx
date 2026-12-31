import { Box, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Box.doc.stories";

const meta = {
  title: "Layout/Box",
  component: Box,
} satisfies Meta<typeof Box>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Box", {
  args: { padding: 4, border: "default", radius: "surface" },
  off: { children: "it holds anything." },
  render: (props) => (
    <Box {...props}>
      <Text>What is inside the box</Text>
    </Box>
  ),
});

export const Surface = grouped(doc, "Box", "Surface");
export const Position = grouped(doc, "Box", "Position");
export const Width = grouped(doc, "Box", "Width");
export const State = grouped(doc, "Box", "State");
