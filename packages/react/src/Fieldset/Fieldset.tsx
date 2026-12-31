import { fieldset, fieldsetDescription, fieldsetLegend } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { join, type HtmlProps } from "../shared.js";

export interface FieldsetProps extends HtmlProps<HTMLFieldSetElement> {
  ref?: Ref<HTMLFieldSetElement>;
  /** What the fields are about, such as "Address". Screen readers say it before each field. */
  legend: ReactNode;
  /** Help text under the legend. */
  description?: ReactNode;
}

/** Fields about one thing, under a name. For choices, `CheckboxGroup` and `RadioGroup` have their own label. */
export function Fieldset({ legend, description, className, children, ...props }: FieldsetProps) {
  return (
    <fieldset data-slot="fieldset" {...props} className={join(fieldset, className)}>
      <legend data-slot="fieldset-legend" className={fieldsetLegend}>
        {legend}
      </legend>
      {description && <div className={fieldsetDescription}>{description}</div>}
      {children}
    </fieldset>
  );
}
