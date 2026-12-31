"use client";

import { field, fieldInput, fieldSegment, fieldSegments, fieldTime } from "@parfait-ui/styles";
import { parseTime, type Time } from "@internationalized/date";
import { useMemo, type ReactNode, type Ref } from "react";
import { DateInput, DateSegment, TimeField as AriaTimeField, type TimeFieldProps as AriaTimeFieldProps } from "react-aria-components";
import { FieldLayout } from "../Field/FieldParts.js";
import type { FieldText } from "../options.js";
import { join, readOnly, uncheckedWhenReadOnly, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface TimeFieldProps
  extends
    Omit<
      AriaTimeFieldProps<Time>,
      | "value"
      | "defaultValue"
      | "onChange"
      | "minValue"
      | "maxValue"
      | "placeholderValue"
      | "validate"
      | "granularity"
      | "hideTimeZone"
      | "shouldForceLeadingZeros"
      | "children"
    >,
    FieldText,
    TestId {
  ref?: Ref<HTMLDivElement>;
  /** The parts of `TimeField`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** The time as "09:30", in 24 hours, when you control it yourself. Use with `onChange`. null is none. */
  value?: string | null;
  /** The time at the start, as "09:30". */
  defaultValue?: string;
  /** Receives the time as "09:30", or null while it is incomplete. Not an event. */
  onChange?: (value: string | null) => void;
  /** The first time allowed, as "09:30". */
  minValue?: string;
  /** The last time allowed, as "09:30". */
  maxValue?: string;
  /** Shows 12 or 24 hours. Without it, what the person's language uses. */
  hourCycle?: 12 | 24;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

const toTime = (value: string | null | undefined) => (value ? parseTime(value) : value === undefined ? undefined : null);

/** A time of day to type. Takes and gives times as "09:30". */
export function TimeFieldRoot({
  className,
  isInvalid,
  value,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  label,
  description,
  errorMessage,
  children,
  ...props
}: TimeFieldProps) {
  const time = useMemo(() => toTime(value), [value]);
  const [min, max] = useMemo(() => [toTime(minValue) ?? undefined, toTime(maxValue) ?? undefined], [minValue, maxValue]);
  return (
    <AriaTimeField<Time>
      data-slot="time-field"
      {...props}
      {...readOnly(props)}
      {...(value !== undefined && { value: time })}
      defaultValue={toTime(defaultValue)}
      minValue={min}
      maxValue={max}
      onChange={(next) => onChange?.(next ? next.toString().slice(0, 5) : null)}
      isInvalid={uncheckedWhenReadOnly({ isInvalid, isReadOnly: props.isReadOnly })}
      className={withClass(field, className)}
    >
      {children ?? (
        <FieldLayout label={label} description={description} errorMessage={errorMessage}>
          <TimeFieldInput />
        </FieldLayout>
      )}
    </AriaTimeField>
  );
}

export interface TimeFieldInputProps extends TestId {
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** The box you type in. */
export function TimeFieldInput({ className, "data-testid": testId }: TimeFieldInputProps) {
  return (
    <DateInput data-slot="time-field-input" data-testid={testId} className={join(`${fieldInput} ${fieldSegments} ${fieldTime}`, className)}>
      {(segment) => <DateSegment segment={segment} className={fieldSegment} />}
    </DateInput>
  );
}
