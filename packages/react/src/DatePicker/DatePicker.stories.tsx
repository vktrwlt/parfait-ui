import { DatePicker } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground, wholeDate } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./DatePicker.doc.stories";

const meta = {
  title: "Inputs/DatePicker",
  component: DatePicker,
} satisfies Meta<typeof DatePicker>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("DatePicker", {
  args: {
    label: "Due date",
    description: "Weekends count too.",
    errorMessage: "Choose a day that is free.",
    value: "2026-12-24",
    isDateUnavailable: "Not set",
  },
  choices: { isDateUnavailable: { "Closed at Christmas": (date: string) => date.endsWith("12-25") || date.endsWith("12-26") } },
  needs: {
    isDateUnavailable: { isOpen: true },
    firstDayOfWeek: { isOpen: true },
    minValue: { isOpen: true },
    maxValue: { isOpen: true },
    startName: { isRange: true },
    endName: { isRange: true },
  },
  render: ({ value, minValue, maxValue, name, startName, endName, ...props }) => {
    const limits = { minValue: wholeDate(minValue), maxValue: wholeDate(maxValue) };
    const day = wholeDate(value) ?? null;
    return props.isRange ? (
      <DatePicker
        key="range"
        {...props}
        {...limits}
        isRange
        startName={startName}
        endName={endName}
        value={value?.start ? value : day && { start: day, end: day }}
      />
    ) : (
      <DatePicker key="day" {...props} {...limits} isRange={false} name={name} value={day ?? value?.start ?? null} />
    );
  },
});

export const Selection = grouped(doc, "DatePicker", "Selection");
export const State = grouped(doc, "DatePicker", "State");
