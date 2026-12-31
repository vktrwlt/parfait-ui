"use client";

import { bar } from "@parfait-ui/styles";
import type { Ref } from "react";
import { ProgressBar as AriaProgressBar, type ProgressBarProps as AriaProgressBarProps } from "react-aria-components";
import { Bar, type BarProps } from "../bar.js";
import type { TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface ProgressBarProps extends Omit<AriaProgressBarProps, "children" | keyof BarProps>, BarProps, TestId {
  ref?: Ref<HTMLDivElement>;
  /** You don't know how long it will take. The bar moves without a value. */
  isIndeterminate?: boolean;
}

/** How far along a task is, such as an upload. For a level, such as storage used, use `Meter`. For a short wait, `Spinner`. */
export function ProgressBar({ label, className, ...props }: ProgressBarProps) {
  return (
    <AriaProgressBar data-slot="progress-bar" {...props} className={withClass(bar, className)}>
      {(state) => <Bar label={label} {...state} />}
    </AriaProgressBar>
  );
}
