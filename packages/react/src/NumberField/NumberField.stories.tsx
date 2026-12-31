import { NumberField } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { numberFormats, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./NumberField.doc.stories";

const meta = {
  title: "Inputs/NumberField",
  component: NumberField,
} satisfies Meta<typeof NumberField>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("NumberField", {
  args: { label: "Seats", description: "You can change this later.", errorMessage: "Choose between 1 and 50.", value: 5, minValue: 1, maxValue: 50, step: 1 },
  choices: { formatOptions: numberFormats },
  needs: { placeholder: { value: "" } },
  tries: { commitBehavior: "type 99, then leave the box.", isWheelDisabled: "press the box, then scroll." },
  render: (props) => <NumberField {...props} />,
});

export const Format = grouped(doc, "NumberField", "Format");
export const State = grouped(doc, "NumberField", "State");
