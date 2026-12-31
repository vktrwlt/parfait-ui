/** A first and last date, given together. A form sends each under its own name. */
import { DatePicker, type DateRange } from "@parfait-ui/react";

export function HolidayDates(props: { value?: DateRange; isRequired?: boolean; isDisabled?: boolean; onChange?: (dates: DateRange | null) => void }) {
  return (
    <DatePicker
      label="Holiday"
      isRange
      startName="from"
      endName="to"
      defaultValue={props.value}
      minValue="2026-12-01"
      isRequired={props.isRequired}
      isDisabled={props.isDisabled}
      onChange={props.onChange}
      description="Both days count."
    />
  );
}
