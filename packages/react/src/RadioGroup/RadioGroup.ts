// No "use client" here: a server component can only read `RadioGroup.Option` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { RadioGroupOption, RadioGroupRoot } from "./RadioGroupParts.js";

export const RadioGroup = Object.assign(RadioGroupRoot, {
  Label: FieldLabel,
  Option: RadioGroupOption,
  Description: FieldDescription,
  Error: FieldError,
});
