"use client";

import { spinner, type SpinnerVariants } from "@parfait-ui/styles";
import type { Ref } from "react";
import { ProgressBar as AriaProgressBar } from "react-aria-components";
import type { TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface SpinnerProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** What is loading, for screen readers. @default "Loading" */
  "aria-label"?: string;
  /** 16, 20 or 36px. @default "md" */
  size?: SpinnerVariants["size"];
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** A short wait of unknown length. A `Button` has its own, with `isPending`. For a long wait, use `ProgressBar`. */
export function Spinner({ "aria-label": label = "Loading", size, className, ref, "data-testid": testId }: SpinnerProps) {
  return (
    <AriaProgressBar
      ref={ref}
      data-slot="spinner"
      data-testid={testId}
      isIndeterminate
      aria-label={label}
      className={withClass(spinner({ size }), className)}
    />
  );
}
