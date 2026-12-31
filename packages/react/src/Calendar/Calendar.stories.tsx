import { Calendar } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground, wholeDate } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Calendar.doc.stories";

const meta = {
  title: "Inputs/Calendar",
  component: Calendar,
} satisfies Meta<typeof Calendar>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Calendar", {
  args: { "aria-label": "Day of the visit", value: "2026-12-17", isDateUnavailable: "Not set" },
  choices: { isDateUnavailable: { "Closed at Christmas": (date: string) => date.endsWith("12-25") || date.endsWith("12-26") } },
  render: ({ value, minValue, maxValue, ...props }) => {
    const limits = { minValue: wholeDate(minValue), maxValue: wholeDate(maxValue) };
    const day = wholeDate(value) ?? value?.start ?? "2026-12-17";
    return props.isRange ? (
      <Calendar key="range" aria-label="Dates" {...props} {...limits} isRange value={value?.start ? value : { start: day, end: day }} />
    ) : (
      <Calendar key="day" aria-label="Day" {...props} {...limits} isRange={false} value={day} />
    );
  },
});

export const Selection = grouped(doc, "Calendar", "Selection");
export const State = grouped(doc, "Calendar", "State");
