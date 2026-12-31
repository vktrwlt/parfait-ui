import { Box, Slider } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { numberFormats, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Slider.doc.stories";

const meta = {
  title: "Inputs/Slider",
  component: Slider,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Slider>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Slider", {
  args: { label: "Volume", value: 40 },
  choices: { formatOptions: numberFormats },
  render: (props) => (
    <Box style={{ width: 320, maxWidth: "100%" }}>
      <Slider {...props} />
    </Box>
  ),
});

export const Value = grouped(doc, "Slider", "Value");
export const State = grouped(doc, "Slider", "State");
