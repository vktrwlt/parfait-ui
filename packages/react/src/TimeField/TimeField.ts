// No "use client" here: a server component can only read `TimeField.*` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { TimeFieldInput, TimeFieldRoot } from "./TimeFieldParts.js";

export const TimeField = Object.assign(TimeFieldRoot, {
  Label: FieldLabel,
  Input: TimeFieldInput,
  Description: FieldDescription,
  Error: FieldError,
});
