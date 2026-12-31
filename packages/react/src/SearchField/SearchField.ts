// No "use client" here: a server component can only read `SearchField.*` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { SearchFieldInput, SearchFieldRoot } from "./SearchFieldParts.js";

export const SearchField = Object.assign(SearchFieldRoot, {
  Label: FieldLabel,
  Input: SearchFieldInput,
  Description: FieldDescription,
  Error: FieldError,
});
