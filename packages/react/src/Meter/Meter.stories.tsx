import { Box, Meter } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { numberFormats, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Meter.doc.stories";

const meta = {
  title: "Feedback/Meter",
  component: Meter,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Meter>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Meter", {
  args: { label: "Storage", value: 64 },
  choices: { formatOptions: numberFormats },
  render: (props) => (
    <Box style={{ width: 320, maxWidth: "100%" }}>
      <Meter {...props} />
    </Box>
  ),
});

export const Tone = grouped(doc, "Meter", "Tone");
