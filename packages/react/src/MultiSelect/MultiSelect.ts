// No "use client" here: a server component can only read `MultiSelect.*` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { MultiSelectInput, MultiSelectOption, MultiSelectRoot } from "./MultiSelectParts.js";
import { SelectGroup } from "../Select/SelectParts.js";

export const MultiSelect = Object.assign(MultiSelectRoot, {
  Label: FieldLabel,
  Input: MultiSelectInput,
  Option: MultiSelectOption,
  Group: SelectGroup,
  Description: FieldDescription,
  Error: FieldError,
});
