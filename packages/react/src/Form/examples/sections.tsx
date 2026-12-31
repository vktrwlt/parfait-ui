/** A longer form, in sections, with fields side by side. */
import { Button, Checkbox, Field, Fieldset, Form, Grid } from "@parfait-ui/react";

export function CompanyForm({ save }: { save: (data: FormData) => void }) {
  return (
    <Form
      onSubmit={(event) => {
        event.preventDefault();
        save(new FormData(event.currentTarget));
      }}
      actions={
        <>
          <Button type="submit">Save</Button>
          <Button type="reset" appearance="ghost">
            Start over
          </Button>
        </>
      }
    >
      <Fieldset legend="Company" description="As it is written on invoices.">
        <Field label="Name" name="company" isRequired autoComplete="organization" />
        <Grid columns={2} gap="fields">
          <Field label="Postcode" name="postcode" autoComplete="postal-code" />
          <Field label="City" name="city" autoComplete="address-level2" />
        </Grid>
      </Fieldset>
      <Fieldset legend="Contact">
        <Field label="Email" name="email" type="email" isRequired autoComplete="email" description="We send invoices here." />
        <Checkbox name="news">Send me product news</Checkbox>
      </Fieldset>
    </Form>
  );
}
