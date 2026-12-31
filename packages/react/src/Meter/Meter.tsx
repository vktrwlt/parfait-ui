"use client";

import { bar, type BarFillVariants } from "@parfait-ui/styles";
import type { Ref } from "react";
import { Meter as AriaMeter, type MeterProps as AriaMeterProps } from "react-aria-components";
import { Bar, type BarProps } from "../bar.js";
import type { TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface MeterProps extends Omit<AriaMeterProps, "children" | keyof BarProps>, BarProps, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Say what it means in the label or `valueLabel` too, not with color alone. @default "accent" */
  tone?: BarFillVariants["tone"];
}

/** A level within known limits, such as storage used. For a task that is moving along, use `ProgressBar`. */
export function Meter({ label, tone, className, ...props }: MeterProps) {
  return (
    <AriaMeter data-slot="meter" {...props} className={withClass(bar, className)}>
      {(state) => <Bar label={label} tone={tone} {...state} />}
    </AriaMeter>
  );
}
