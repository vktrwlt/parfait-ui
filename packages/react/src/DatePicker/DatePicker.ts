// No "use client" here: a server component can only read `DatePicker.*` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { DatePickerInput, DatePickerRoot } from "./DatePickerParts.js";

export const DatePicker = Object.assign(DatePickerRoot, {
  Label: FieldLabel,
  Input: DatePickerInput,
  Description: FieldDescription,
  Error: FieldError,
});
