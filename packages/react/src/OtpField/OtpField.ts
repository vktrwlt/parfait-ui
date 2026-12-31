// No "use client" here: a server component can only read `OtpField.Input` if this file runs there too.
import { FieldDescription, FieldError, FieldLabel } from "../Field/FieldParts.js";
import { OtpFieldInput, OtpFieldRoot } from "./OtpFieldParts.js";

export const OtpField = Object.assign(OtpFieldRoot, { Label: FieldLabel, Input: OtpFieldInput, Description: FieldDescription, Error: FieldError });
