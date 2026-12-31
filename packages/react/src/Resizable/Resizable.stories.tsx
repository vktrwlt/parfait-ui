import { Box, Resizable, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Resizable.doc.stories";

const meta = {
  title: "Layout/Resizable",
  component: Resizable,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Resizable>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Resizable", {
  args: { "aria-label": "Width of the list" },
  ranges: { defaultSize: [0, 100], minSize: [0, 100], maxSize: [0, 100] },
  render: (props) => (
    <Box border="default" radius="surface" style={{ height: 280 }}>
      <Resizable aria-label="Width of the list" {...props}>
        <Box padding={4}>
          <Text weight="bold">Messages</Text>
        </Box>
        <Box padding={4}>
          <Text>Pick a message to read it here.</Text>
        </Box>
      </Resizable>
    </Box>
  ),
});

export const Orientation = grouped(doc, "Resizable", "Orientation");
