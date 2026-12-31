// No "use client" here: a server component can only read `FileField.*` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { FileFieldInput, FileFieldRoot } from "./FileFieldParts.js";

export const FileField = Object.assign(FileFieldRoot, {
  Label: FieldLabel,
  Input: FileFieldInput,
  Description: FieldDescription,
  Error: FieldError,
});
