/** Dates go in and come out as "2026-12-24". */
import { DatePicker } from "@parfait-ui/react";

export function DueDate({ value, isRequired, onChange }: { value?: string; isRequired?: boolean; onChange?: (date: string | null) => void }) {
  return (
    <DatePicker
      label="Due date"
      name="due"
      defaultValue={value}
      minValue="2026-12-01"
      isRequired={isRequired}
      onChange={onChange}
      description="We remind you the day before."
    />
  );
}
