/** Another language: dates, numbers and the reading direction follow. */
import { DatePicker, Provider, Stack } from "@parfait-ui/react";

export function ArabicSection() {
  return (
    <Provider locale="ar-EG">
      <Stack>
        <DatePicker label="اليوم" name="day" defaultValue="2026-12-24" />
      </Stack>
    </Provider>
  );
}
