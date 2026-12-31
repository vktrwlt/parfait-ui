"use client";

import { scrollArea, type ScrollAreaVariants } from "@parfait-ui/styles";
import type { ReactNode } from "react";
import { join, type TestId } from "../shared.js";
import { useScrollStop } from "../useScrollStop.js";

export interface ScrollAreaProps extends TestId {
  /** Names it for screen readers and keyboards, such as "Release notes". */
  "aria-label": string;
  children: ReactNode;
  /** The tallest it gets before it scrolls: 160, 280 or 440px. `fill` takes its container's height. @default "md" */
  size?: ScrollAreaVariants["size"];
  className?: string;
}

/** Part of a page that scrolls by itself, with a slim scrollbar. Use it sparingly: scrolling inside scrolling is easy to get stuck in. */
export function ScrollArea({ "aria-label": label, children, size, className, "data-testid": testId }: ScrollAreaProps) {
  const ref = useScrollStop(label);
  return (
    <div ref={ref} data-slot="scroll-area" data-testid={testId} className={join(scrollArea({ size }), className)}>
      <div>{children}</div>
    </div>
  );
}
