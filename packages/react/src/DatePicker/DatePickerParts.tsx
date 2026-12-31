"use client";

import {
  calendar,
  calendarPopup,
  field,
  fieldAction,
  fieldBare,
  fieldGroup,
  fieldIcon,
  fieldInput,
  fieldRange,
  fieldRangeDash,
  fieldRangeDate,
  fieldSegment,
  fieldSegments,
  popup,
} from "@parfait-ui/styles";
import { parseDate, type CalendarDate } from "@internationalized/date";
import { useContext, useEffect, useMemo, type ReactNode, type Ref } from "react";
import {
  Button as AriaButton,
  DateInput,
  DateSegment,
  DatePicker as AriaDatePicker,
  DateRangePicker as AriaDateRangePicker,
  DateRangePickerStateContext,
  Dialog,
  Group,
  Popover,
  type DatePickerProps as AriaDatePickerProps,
  type DateRangePickerProps as AriaDateRangePickerProps,
} from "react-aria-components";
import { CalendarView } from "../Calendar/Calendar.js";
import { RangeCalendarView, toRange, type DateRange } from "../Calendar/CalendarRange.js";
import { FieldLayout } from "../Field/FieldParts.js";
import { IconCalendar } from "@parfait-ui/icons";
import type { FieldText } from "../options.js";
import { join, popupGap, readOnly, uncheckedWhenReadOnly, useOpen, usePopup, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

interface DatePickerBaseProps extends FieldText {
  ref?: Ref<HTMLDivElement>;
  /** The parts of `DatePicker`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** The first date allowed, as "2026-12-24". */
  minValue?: string;
  /** The last date allowed, as "2026-12-24". */
  maxValue?: string;
  /** Return true for dates nobody can pick, such as days that are full. A range can't go across them. */
  isDateUnavailable?: (date: string) => boolean;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

export interface DatePickerDayProps
  extends
    DatePickerBaseProps,
    Omit<
      AriaDatePickerProps<CalendarDate>,
      | keyof DatePickerBaseProps
      | "name"
      | "value"
      | "defaultValue"
      | "onChange"
      | "minValue"
      | "maxValue"
      | "isDateUnavailable"
      | "placeholderValue"
      | "validate"
      | "granularity"
      | "hourCycle"
      | "hideTimeZone"
      | "pageBehavior"
      | "shouldCloseOnSelect"
      | "shouldForceLeadingZeros"
    >,
    TestId {
  /** Asks for a first and last date instead of one. Values are then `{ start: "2026-12-24", end: "2026-12-31" }`. */
  isRange?: false;
  /** What a form calls the date. With `isRange`, use `startName` and `endName`. */
  name?: string;
  /** With `isRange`: what a form calls the first date. */
  startName?: undefined;
  /** With `isRange`: what a form calls the last date. */
  endName?: undefined;
  /** The date as "2026-12-24", or both dates with `isRange`, when you control it yourself. Use with `onChange`. null is none. */
  value?: string | null;
  /** The date at the start, as "2026-12-24", or both dates with `isRange`. */
  defaultValue?: string;
  /** Receives the date as "2026-12-24", or `{ start, end }` with `isRange`, or null while it is incomplete. Not an event. */
  onChange?: (value: string | null) => void;
}

export interface DatePickerRangeProps
  extends
    DatePickerBaseProps,
    Omit<
      AriaDateRangePickerProps<CalendarDate>,
      | keyof DatePickerBaseProps
      | "startName"
      | "endName"
      | "allowsNonContiguousRanges"
      | "value"
      | "defaultValue"
      | "onChange"
      | "minValue"
      | "maxValue"
      | "isDateUnavailable"
      | "placeholderValue"
      | "validate"
      | "granularity"
      | "hourCycle"
      | "hideTimeZone"
      | "pageBehavior"
      | "shouldCloseOnSelect"
      | "shouldForceLeadingZeros"
    >,
    TestId {
  isRange: true;
  name?: undefined;
  startName?: string;
  endName?: string;
  value?: DateRange | null;
  defaultValue?: DateRange;
  onChange?: (value: DateRange | null) => void;
}

export type DatePickerProps = DatePickerDayProps | DatePickerRangeProps;

/** Text in, date out. Undefined and null mean different things to React Aria, so both pass through. */
const toDate = (value: string | null | undefined) => (value ? parseDate(value) : value === undefined ? undefined : null);

/** The settings both kinds take, in React Aria's terms. */
function useShared({ minValue, maxValue, isDateUnavailable, isInvalid, isReadOnly }: DatePickerBaseProps & { isReadOnly?: boolean }) {
  const [min, max] = useMemo(() => [toDate(minValue) ?? undefined, toDate(maxValue) ?? undefined], [minValue, maxValue]);
  return {
    minValue: min,
    maxValue: max,
    isDateUnavailable: isDateUnavailable && ((day: { toString(): string }) => isDateUnavailable(day.toString())),
    isInvalid: uncheckedWhenReadOnly({ isInvalid, isReadOnly }),
  };
}

const contents = ({ label, description, errorMessage, children }: DatePickerBaseProps) =>
  children ?? (
    <FieldLayout label={label} description={description} errorMessage={errorMessage}>
      <DatePickerInput />
    </FieldLayout>
  );

function OneDate({ className, value, defaultValue, onChange, label, description, errorMessage, children, ...props }: DatePickerDayProps) {
  const date = useMemo(() => toDate(value), [value]);
  return (
    <AriaDatePicker<CalendarDate>
      data-slot="date-picker"
      {...props}
      {...useShared(props)}
      {...readOnly(props)}
      {...useOpen(props)}
      {...(value !== undefined && { value: date })}
      defaultValue={toDate(defaultValue)}
      onChange={(day) => onChange?.(day ? day.toString() : null)}
      className={withClass(field, className)}
    >
      {contents({ label, description, errorMessage, children })}
    </AriaDatePicker>
  );
}

function TwoDates({ className, value, defaultValue, onChange, label, description, errorMessage, children, ...props }: DatePickerRangeProps) {
  const range = useMemo(() => toRange(value), [value?.start, value?.end, value === null]);
  return (
    <AriaDateRangePicker<CalendarDate>
      data-slot="date-picker"
      {...props}
      {...useShared(props)}
      {...readOnly(props)}
      {...useOpen(props)}
      {...(value !== undefined && { value: range })}
      defaultValue={toRange(defaultValue)}
      onChange={(days) => onChange?.(days ? { start: days.start.toString(), end: days.end.toString() } : null)}
      className={withClass(field, className)}
    >
      {contents({ label, description, errorMessage, children })}
    </AriaDateRangePicker>
  );
}

/**
 * A date to type or pick from a calendar, or a first and last date with `isRange`.
 *
 * Shows dates the way the person's language writes them, but takes and gives them as "2026-12-24", which is also what a form sends.
 */
export function DatePickerRoot(props: DatePickerProps) {
  return props.isRange ? <TwoDates {...props} /> : <OneDate {...props} />;
}

/** After a click React Aria focuses the picked day without scrolling to it, which hides it where the calendar has to scroll. */
function PickedDay() {
  useEffect(() => {
    // Its height is limited after it is placed.
    const frame = requestAnimationFrame(() => document.activeElement?.closest("td")?.scrollIntoView({ block: "nearest" }));
    return () => cancelAnimationFrame(frame);
  }, []);
  return null;
}

export interface DatePickerInputProps extends TestId {
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** The box you type in, and the calendar its button opens. With `isRange`, both dates are in the one box. */
export function DatePickerInput({ className, "data-testid": testId }: DatePickerInputProps) {
  const { marker, overlay } = usePopup<HTMLElement>("end");
  const isRange = !!useContext(DateRangePickerStateContext);
  return (
    <>
      <Group data-slot="date-picker-input" data-testid={testId} className={join(`${fieldInput} ${fieldGroup}`, className)}>
        {isRange ? (
          <div className={`${fieldBare} ${fieldSegments} ${fieldRange}`}>
            <DateInput slot="start" className={fieldRangeDate}>
              {(segment) => <DateSegment segment={segment} className={fieldSegment} />}
            </DateInput>
            <span aria-hidden className={fieldRangeDash}>
              –
            </span>
            <DateInput slot="end" className={fieldRangeDate}>
              {(segment) => <DateSegment segment={segment} className={fieldSegment} />}
            </DateInput>
          </div>
        ) : (
          <DateInput className={`${fieldBare} ${fieldSegments}`}>{(segment) => <DateSegment segment={segment} className={fieldSegment} />}</DateInput>
        )}
        <AriaButton className={fieldAction}>
          <IconCalendar className={fieldIcon} />
        </AriaButton>
      </Group>
      <span ref={marker} hidden />
      <Popover ref={overlay} data-slot="date-picker-popup" className={`${popup} ${calendarPopup}`} placement="bottom end" offset={popupGap}>
        <Dialog className={calendar}>
          <PickedDay />
          {isRange ? <RangeCalendarView /> : <CalendarView />}
        </Dialog>
      </Popover>
    </>
  );
}
