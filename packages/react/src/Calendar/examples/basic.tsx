/** A month that is always visible, with days that are full. */
import { Calendar, Card } from "@parfait-ui/react";

const full = ["2026-12-25", "2026-12-26"];

export function VisitCalendar(props: { onChange: (date: string) => void }) {
  return (
    <Card direction="row">
      <Calendar
        aria-label="Day of the visit"
        defaultValue="2026-12-17"
        minValue="2026-12-07"
        isDateUnavailable={(date) => full.includes(date)}
        onChange={props.onChange}
      />
    </Card>
  );
}
