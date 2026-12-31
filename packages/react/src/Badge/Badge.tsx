import { badge, type BadgeVariants } from "@parfait-ui/styles";
import type { Ref } from "react";
import { groupText } from "../groupText.js";
import { join, type HtmlProps } from "../shared.js";

export interface BadgeProps extends HtmlProps<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
  /** What the color says. The words must say it too. @default "neutral" */
  tone?: BadgeVariants["tone"];
}

/** A short status, role or count. Not clickable. */
export function Badge({ tone, className, children, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" {...props} className={join(badge({ tone }), className)}>
      {groupText(children)}
    </span>
  );
}
