import { separator } from "@parfait-ui/styles";
import type { Ref } from "react";
import { join, type TestId } from "../shared.js";

export interface SeparatorProps extends TestId {
  ref?: Ref<HTMLHRElement>;
  /** "vertical" goes between things in a row. @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** A line between two groups. The space around it comes from the `Stack` it is in. For a list, use `dividers` on `Stack`. */
export function Separator({ orientation = "horizontal", className, ref, "data-testid": testId }: SeparatorProps) {
  return <hr ref={ref} data-slot="separator" data-testid={testId} aria-orientation={orientation} className={join(separator, className)} />;
}
