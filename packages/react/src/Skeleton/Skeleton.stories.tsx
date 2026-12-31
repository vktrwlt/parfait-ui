import { Box, Skeleton } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Skeleton.doc.stories";

const meta = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Skeleton>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Skeleton", {
  args: { lines: 3 },
  ranges: { lines: [1, 12] },
  render: (props) => (
    <Box style={{ width: 320, maxWidth: "100%" }}>
      <Skeleton {...props} />
    </Box>
  ),
});

export const Shape = grouped(doc, "Skeleton", "Shape");
export const Content = grouped(doc, "Skeleton", "Content");
