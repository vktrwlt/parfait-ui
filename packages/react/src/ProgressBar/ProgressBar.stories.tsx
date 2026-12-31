import { Box, ProgressBar } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { numberFormats, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./ProgressBar.doc.stories";

const meta = {
  title: "Feedback/ProgressBar",
  component: ProgressBar,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ProgressBar>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("ProgressBar", {
  args: { label: "Uploading", value: 40 },
  choices: { formatOptions: numberFormats },
  render: (props) => (
    <Box style={{ width: 320, maxWidth: "100%" }}>
      <ProgressBar {...props} />
    </Box>
  ),
});

export const Progress = grouped(doc, "ProgressBar", "Progress");
