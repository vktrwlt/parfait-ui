import { Box, Separator, Stack, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Separator.doc.stories";

const meta = {
  title: "Layout/Separator",
  component: Separator,
} satisfies Meta<typeof Separator>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Separator", {
  render: (props) => (
    <Box style={{ width: 240 }}>
      <Stack direction={props.orientation === "vertical" ? "row" : "column"} align="stretch">
        <Text>Above or before</Text>
        <Separator {...props} />
        <Text>Below or after</Text>
      </Stack>
    </Box>
  ),
});

export const Orientation = grouped(doc, "Separator", "Orientation");
