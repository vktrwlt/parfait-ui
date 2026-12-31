import { Box, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Text.doc.stories";

const meta = {
  title: "Text/Text",
  component: Text,
} satisfies Meta<typeof Text>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Text", {
  args: { children: "Harbor moves the booking pages to the new design, one page at a time." },
  render: (props) => (
    <Box maxWidth="sm">
      <Text {...props} />
    </Box>
  ),
});

export const Size = grouped(doc, "Text", "Size");
export const Color = grouped(doc, "Text", "Color");
export const Weight = grouped(doc, "Text", "Weight");
export const Overflow = grouped(doc, "Text", "Overflow");
export const Combined = grouped(doc, "Text", "Combined");
