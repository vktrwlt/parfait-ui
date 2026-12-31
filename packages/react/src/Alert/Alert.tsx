import { alert, alertActions, alertContent, alertIcon, alertTitle, type AlertVariants } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { statusIcons } from "../statusIcons.js";
import { join, type HtmlProps } from "../shared.js";

export interface AlertProps extends Omit<HtmlProps<HTMLDivElement>, "title"> {
  ref?: Ref<HTMLDivElement>;
  /** Color and icon. "danger" is an urgent announcement to screen readers, the others a polite one. @default "info" */
  tone?: AlertVariants["tone"];
  /** A short summary, in bold. */
  title?: ReactNode;
  /** One or two small buttons under the text, such as "Try again". */
  actions?: ReactNode;
}

/**
 * A message that stays on the page, such as a failed save or a warning.
 *
 * Screen readers can miss a polite one that appears later, such as "Saved". Keep a
 * `<Box role="status">` on the page and put the `Alert` inside it, with `role="none"`.
 *
 * For a problem with one field, use that field's error. To ask a question, use `Dialog`.
 */
export function Alert({ tone = "info", title, actions, children, className, ...props }: AlertProps) {
  const Icon = statusIcons[tone];
  return (
    <div data-slot="alert" role={tone === "danger" ? "alert" : "status"} {...props} className={join(alert({ tone }), className)}>
      <Icon size="md" className={alertIcon} />
      <div className={alertContent}>
        {title && <div className={alertTitle}>{title}</div>}
        {children && <div>{children}</div>}
        {actions && <div className={alertActions}>{actions}</div>}
      </div>
    </div>
  );
}
