import { Box, Image } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { pictures, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Image.doc.stories";

const meta = {
  title: "Data display/Image",
  component: Image,
} satisfies Meta<typeof Image>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Image", {
  args: { alt: "Boats in the harbor at sunset", src: "Sunset" },
  choices: { src: pictures },
  off: { children: "an image holds nothing." },
  render: ({ alt = "", src, ...props }) => (
    <Box style={{ width: 320, maxWidth: "100%" }}>
      <Image key={src} alt={alt} src={src} {...props} />
    </Box>
  ),
});

export const Ratio = grouped(doc, "Image", "Ratio");
export const Fit = grouped(doc, "Image", "Fit");
export const Place = grouped(doc, "Image", "Place");
