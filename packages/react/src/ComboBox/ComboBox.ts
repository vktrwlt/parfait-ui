// No "use client" here: a server component can only read `ComboBox.*` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { ComboBoxInput, ComboBoxRoot } from "./ComboBoxParts.js";
import { SelectGroup, SelectOption } from "../Select/SelectParts.js";

export const ComboBox = Object.assign(ComboBoxRoot, {
  Label: FieldLabel,
  Input: ComboBoxInput,
  Option: SelectOption,
  Group: SelectGroup,
  Description: FieldDescription,
  Error: FieldError,
});
