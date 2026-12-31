import { list, text, type TextVariants } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import type { Token } from "../ownTokens.js";
import { join, textColor, type HtmlProps } from "../shared.js";

export interface ListProps extends Omit<HtmlProps<HTMLElement>, "children"> {
  ref?: Ref<HTMLElement>;
  /** The points, in order: text, or text with a `Link` or another `List` in it. */
  items: readonly ReactNode[];
  /** What stands before each point. "number" when the order matters, such as steps. @default "bullet" */
  marker?: "bullet" | "number";
  /** By role, as on `Text`: 14, 16 or 20px. Without it, the same as the text around it. */
  size?: Exclude<TextVariants["size"], "headline">;
  /** `muted` for less important text. Without it, the same as the text around it. Or your own, from `defineTokens`. */
  color?: TextVariants["color"] | Token<"fg">;
}

/** Points to read, with a bullet or a number before each. For rows with a picture or buttons, use `Item`. */
export function List({ items, marker = "bullet", size, color, className, style, ...props }: ListProps) {
  const look = textColor(color, style);
  const Tag = (marker === "number" ? "ol" : "ul") as "ul";
  return (
    <Tag
      data-slot="list"
      {...(props as HtmlProps<HTMLUListElement>)}
      style={look.style}
      className={join(`${text({ size, color: look.color })} ${list}`, className)}
    >
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </Tag>
  );
}
