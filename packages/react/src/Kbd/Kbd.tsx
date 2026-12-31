import { kbd } from "@parfait-ui/styles";
import type { Ref } from "react";
import { join, type HtmlProps } from "../shared.js";

export interface KbdProps extends HtmlProps<HTMLElement> {
  ref?: Ref<HTMLElement>;
}

/** A key to press, such as "Ctrl". One for each key. */
export function Kbd({ className, ...props }: KbdProps) {
  return <kbd data-slot="kbd" {...props} className={join(kbd, className)} />;
}
