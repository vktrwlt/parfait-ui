/** A first and last day, with days that are full. */
import { Calendar, Card, type DateRange } from "@parfait-ui/react";

const full = ["2027-01-07", "2027-01-08"];

export function StayCalendar(props: { isDisabled?: boolean; onChange?: (dates: DateRange) => void }) {
  return (
    <Card direction="row">
      <Calendar
        isRange
        aria-label="Dates of the stay"
        defaultValue={{ start: "2026-12-24", end: "2027-01-03" }}
        minValue="2026-12-07"
        isDateUnavailable={(date) => full.includes(date)}
        isDisabled={props.isDisabled}
        onChange={props.onChange}
      />
    </Card>
  );
}
