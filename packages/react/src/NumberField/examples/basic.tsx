/** A count with limits, and a price. */
import { NumberField, Stack } from "@parfait-ui/react";

export function OrderFields() {
  return (
    <Stack gap="fields" maxWidth="sm">
      <NumberField label="Seats" name="seats" defaultValue={5} minValue={1} maxValue={50} description="Up to 50." />
      <NumberField label="Budget" name="budget" isRequired minValue={0} formatOptions={{ style: "currency", currency: "EUR" }} placeholder="€0.00" />
    </Stack>
  );
}
