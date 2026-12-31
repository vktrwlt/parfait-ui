// No "use client" here: a server component can only read `NumberField.*` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { NumberFieldInput, NumberFieldRoot } from "./NumberFieldParts.js";

export const NumberField = Object.assign(NumberFieldRoot, {
  Label: FieldLabel,
  Input: NumberFieldInput,
  Description: FieldDescription,
  Error: FieldError,
});
