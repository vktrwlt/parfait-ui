import { heading, type HeadingVariants } from "@parfait-ui/styles";
import type { Ref } from "react";
import { join, type HtmlProps } from "../shared.js";

const sizes = { 1: "headline", 2: "titleLarge", 3: "title", 4: "titleSmall", 5: "titleSmall", 6: "label" } as const;

export interface HeadingProps extends HtmlProps<HTMLHeadingElement> {
  ref?: Ref<HTMLHeadingElement>;
  /** Its place in the page's outline: one 1 per page, then 2 for sections, 3 inside those. Don't skip levels. 5 and 6 are for text from somewhere else, such as Markdown. */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /** Its look, by role, only when that differs from its level. The `display` sizes are for marketing pages. @default from `level`: 28, 22, 18, 16, 16 or 14px */
  size?: HeadingVariants["size"];
  align?: HeadingVariants["align"];
  /** Keep to one line, ending in "…" when it doesn't fit. */
  truncate?: boolean;
}

/** A page, section or card title. */
export function Heading({ level, size = sizes[level], align, truncate, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return <Tag data-slot="heading" {...props} className={join(heading({ size, align, truncate: truncate || undefined }), className)} />;
}
