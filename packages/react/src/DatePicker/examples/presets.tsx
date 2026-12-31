/** Buttons for the usual ranges, beside the field. */
import { Button, DatePicker, Stack, type DateRange } from "@parfait-ui/react";
import { useState } from "react";

const presets = [
  { label: "This week", dates: { start: "2026-12-21", end: "2026-12-27" } },
  { label: "December", dates: { start: "2026-12-01", end: "2026-12-31" } },
];

export function ReportDates() {
  const [dates, setDates] = useState<DateRange | null>(presets[0]!.dates);
  return (
    <Stack gap="choices">
      <DatePicker label="Dates of the report" isRange value={dates} onChange={setDates} />
      <Stack direction="row" gap="inline">
        {presets.map((p) => (
          <Button key={p.label} appearance="secondary" size="sm" onPress={() => setDates(p.dates)}>
            {p.label}
          </Button>
        ))}
      </Stack>
    </Stack>
  );
}
