/** What `type` does: a password, a web address and a color. */
import { Field, Stack } from "@parfait-ui/react";

export function TypedFields() {
  return (
    <Stack gap="fields" maxWidth="sm">
      <Field label="Password" name="password" type="password" autoComplete="new-password" />
      <Field label="Website" name="site" type="url" placeholder="https://" />
      <Field label="Label color" name="color" type="color" defaultValue="#7046dc" />
    </Stack>
  );
}
