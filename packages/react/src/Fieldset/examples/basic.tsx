/** Fields that make one address. */
import { Field, Fieldset, Grid } from "@parfait-ui/react";

export function AddressFields() {
  return (
    <Fieldset legend="Address" description="Where we send the invoice.">
      <Field label="Street" name="street" autoComplete="street-address" />
      <Grid columns={2} gap="fields">
        <Field label="Postcode" name="postcode" autoComplete="postal-code" />
        <Field label="City" name="city" autoComplete="address-level2" />
      </Grid>
    </Fieldset>
  );
}
