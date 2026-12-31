/** Label, help text and automatic error messages. */
import { Field } from "@parfait-ui/react";

export function EmailField() {
  return <Field label="Email" name="email" type="email" isRequired placeholder="you@example.com" description="We only use this to sign you in." />;
}
