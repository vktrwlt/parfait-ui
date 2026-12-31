/** Levels, with a tone when they need attention. The words say it too. */
import { Meter, Stack } from "@parfait-ui/react";

export function Usage() {
  return (
    <Stack maxWidth="sm">
      <Meter label="Seats" value={12} maxValue={50} valueLabel="12 of 50" />
      <Meter label="Password strength" value={90} tone="success" valueLabel="Strong" />
      <Meter label="Storage" value={92} tone="warning" valueLabel="Almost full, 9.2 of 10 GB" />
      <Meter label="Monthly limit" value={100} tone="danger" valueLabel="Reached" />
    </Stack>
  );
}
