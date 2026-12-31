import { FileField } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./FileField.doc.stories";

const meta = {
  title: "Inputs/FileField",
  component: FileField,
} satisfies Meta<typeof FileField>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("FileField", {
  args: {
    label: "Attachments",
    description: "Pictures or PDFs, up to 5 MB each.",
    errorMessage: "That file is too big.",
    accept: ["image/*", ".pdf"],
    fileNames: ["lease-2026.pdf"],
  },
  needs: { fileNames: { isReadOnly: true } },
  render: (props) => <FileField {...props} />,
});

export const Selection = grouped(doc, "FileField", "Selection");
export const State = grouped(doc, "FileField", "State");
