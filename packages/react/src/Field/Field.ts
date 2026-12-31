// No "use client" here: a server component can only read `Field.Label` if this file runs there too.
import { FieldDescription, FieldError, FieldInput, FieldLabel, FieldRoot, FieldTextArea } from "./FieldParts.js";

export const Field = Object.assign(FieldRoot, {
  Label: FieldLabel,
  Input: FieldInput,
  TextArea: FieldTextArea,
  Description: FieldDescription,
  Error: FieldError,
});
