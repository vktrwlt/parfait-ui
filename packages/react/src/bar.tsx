"use client";

import { barFill, barHeader, barTrack, barValue, fieldLabel, type BarFillVariants } from "@parfait-ui/styles";
import type { ReactNode } from "react";
import { Label } from "react-aria-components";

/** What `ProgressBar` and `Meter` both take. */
export interface BarProps {
  /** Its name, above the line. Without one, give an `aria-label`. */
  label?: ReactNode;
  /** How much there is now, between `minValue` and `maxValue`. @default 0 */
  value?: number;
  /** @default 0 */
  minValue?: number;
  /** @default 100 */
  maxValue?: number;
  /** Text in place of the percentage, such as "3 of 8 files". */
  valueLabel?: string;
  /** How the number is written. Without it, a percentage. */
  formatOptions?: Intl.NumberFormatOptions;
}

/** The line of `ProgressBar` and `Meter`, with its label and value above it. */
export function Bar({
  label,
  valueText,
  percentage,
  tone,
  isIndeterminate,
}: {
  label: ReactNode;
  valueText?: string;
  percentage?: number;
  tone?: BarFillVariants["tone"];
  isIndeterminate?: boolean;
}) {
  return (
    <>
      {label && (
        <div className={barHeader}>
          <Label elementType="span" className={fieldLabel}>
            {label}
          </Label>
          {!isIndeterminate && <span className={barValue}>{valueText}</span>}
        </div>
      )}
      <div className={barTrack}>
        <div className={barFill({ tone, isIndeterminate: isIndeterminate || undefined })} style={isIndeterminate ? undefined : { width: `${percentage}%` }} />
      </div>
    </>
  );
}
