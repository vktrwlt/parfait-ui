// No "use client" here: a server component can only read `Select.Option` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { SelectGroup, SelectInput, SelectOption, SelectRoot } from "./SelectParts.js";

export const Select = Object.assign(SelectRoot, {
  Label: FieldLabel,
  Input: SelectInput,
  Option: SelectOption,
  Group: SelectGroup,
  Description: FieldDescription,
  Error: FieldError,
});
