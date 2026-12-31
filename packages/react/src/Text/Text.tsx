import { text, type TextVariants } from "@parfait-ui/styles";
import type { Ref } from "react";
import type { Token } from "../ownTokens.js";
import { join, textColor, type HtmlProps } from "../shared.js";

export interface TextProps extends HtmlProps<HTMLElement> {
  ref?: Ref<HTMLElement>;
  /** Use "span" inside other text. @default "p" */
  as?: "p" | "span" | "div" | "strong" | "em" | "small" | "time" | "li";
  /** By role: "body" for most text (16px), "label" for help text and captions (14px), "bodyLarge" for an introduction (20px), "headline" for a big number (28px). For titles, use `Heading`. Without it, the same as the text around it. */
  size?: TextVariants["size"];
  /** `muted` for less important text. Without it, the same as the text around it. Or your own, from `defineTokens`. */
  color?: TextVariants["color"] | Token<"fg">;
  weight?: TextVariants["weight"];
  align?: TextVariants["align"];
  /** Keep to one line, ending in "…" when it doesn't fit. */
  truncate?: boolean;
}

/** A paragraph, or a piece of text. For titles use `Heading`; for form labels use the control's own label. */
export function Text({ as: Tag = "p", size, color, weight, align, truncate, className, style, ...props }: TextProps) {
  const look = textColor(color, style);
  const Element = Tag as "p";
  return (
    <Element
      data-slot="text"
      {...(props as HtmlProps<HTMLParagraphElement>)}
      style={look.style}
      className={join(text({ size, color: look.color, weight, align, truncate: truncate || undefined }), className)}
    />
  );
}
