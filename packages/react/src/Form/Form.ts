// No "use client" here: a server component can only read `Form.Actions` if this file runs there too.
import { FormActions, FormRoot } from "./FormParts.js";

export const Form = Object.assign(FormRoot, { Actions: FormActions });
