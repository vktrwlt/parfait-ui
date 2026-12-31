import { TimeField } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground, wholeTime } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./TimeField.doc.stories";

const meta = {
  title: "Inputs/TimeField",
  component: TimeField,
} satisfies Meta<typeof TimeField>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("TimeField", {
  args: { label: "Start", description: "In your own time zone.", errorMessage: "Choose a time between 9 and 5.", value: "09:30" },
  tries: { minValue: "type an earlier time, then leave the box.", maxValue: "type a later time, then leave the box." },
  render: ({ value, minValue, maxValue, ...props }) => (
    <TimeField {...props} value={wholeTime(value) ?? null} minValue={wholeTime(minValue)} maxValue={wholeTime(maxValue)} />
  ),
});

export const Format = grouped(doc, "TimeField", "Format");
export const Place = grouped(doc, "TimeField", "Place");
export const State = grouped(doc, "TimeField", "State");
