// No "use client" here: a server component can only read `CheckboxGroup.*` if this file runs there too.
import { FieldDescription, FieldLabel } from "../Field/FieldParts.js";
import { CheckboxGroupError, CheckboxGroupRoot } from "./CheckboxGroupParts.js";

export const CheckboxGroup = Object.assign(CheckboxGroupRoot, {
  Label: FieldLabel,
  Description: FieldDescription,
  Error: CheckboxGroupError,
});
