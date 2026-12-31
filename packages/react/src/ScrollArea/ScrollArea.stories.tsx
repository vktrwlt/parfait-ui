import { Box, ScrollArea, Stack, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./ScrollArea.doc.stories";

const meta = {
  title: "Layout/ScrollArea",
  component: ScrollArea,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ScrollArea>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("ScrollArea", {
  args: { "aria-label": "What's new" },
  off: { children: "it holds anything long." },
  render: (props) => (
    <Box maxWidth="sm" style={{ height: 480 }}>
      <ScrollArea aria-label="What's new" {...props}>
        <Stack>
          {Array.from({ length: 30 }, (_, i) => (
            <Text key={i}>Change number {i + 1}</Text>
          ))}
        </Stack>
      </ScrollArea>
    </Box>
  ),
});

export const Content = grouped(doc, "ScrollArea", "Content");
export const Size = grouped(doc, "ScrollArea", "Size");
