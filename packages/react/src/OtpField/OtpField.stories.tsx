import { OtpField } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./OtpField.doc.stories";

const meta = {
  title: "Inputs/OtpField",
  component: OtpField,
} satisfies Meta<typeof OtpField>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("OtpField", {
  args: { label: "Code", description: "We sent it to your phone.", errorMessage: "That code is not right.", value: "123" },
  ranges: { length: [1, 8] },
  render: (props) => <OtpField {...props} />,
});

export const Characters = grouped(doc, "OtpField", "Characters");
export const State = grouped(doc, "OtpField", "State");
