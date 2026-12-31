/** Several lines of text. */
import { Field } from "@parfait-ui/react";

export function NotesField() {
  return <Field label="Notes" name="notes" isMultiline rows={4} description="Only your team sees these." />;
}
