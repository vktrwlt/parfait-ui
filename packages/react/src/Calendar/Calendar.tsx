"use client";

import { calendarBox, calendarDay, calendarGrid, calendarHeader, calendarTitle } from "@parfait-ui/styles";
import { parseDate } from "@internationalized/date";
import { useContext, useMemo, type Ref } from "react";
import {
  Calendar as AriaCalendar,
  CalendarCell,
  CalendarGrid,
  CalendarHeading,
  CalendarStateContext,
  type CalendarProps as AriaCalendarProps,
} from "react-aria-components";
import type { CalendarDate } from "@internationalized/date";
import { Button } from "../Button/Button.js";
import { RangeCalendarView, toRange, type DateRange } from "./CalendarRange.js";
import { IconChevronLeft, IconChevronRight } from "@parfait-ui/icons";
import { join, type TestId } from "../shared.js";

/** React Aria leaves the picked day unmarked while the calendar is disabled, so mark it here. */
function Day({ date }: { date: CalendarDate }) {
  const picked = useContext(CalendarStateContext)?.value;
  const value = picked && "compare" in picked ? picked : undefined;
  return <CalendarCell date={date} data-picked={(value && value.compare(date) === 0) || undefined} className={calendarDay} />;
}

/** One month, with buttons for the ones around it. React Aria says of each day that it is off, but not of the calendar. */
export function CalendarView(props: AriaCalendarProps<CalendarDate>) {
  return (
    <AriaCalendar<CalendarDate>
      render={(dom) => <div {...dom} aria-disabled={props.isDisabled || undefined} data-readonly={props.isReadOnly || undefined} />}
      {...props}
    >
      <div className={calendarHeader}>
        <Button slot="previous" appearance="ghost" size="sm" aria-label="Previous month">
          <IconChevronLeft />
        </Button>
        <CalendarHeading className={calendarTitle} />
        <Button slot="next" appearance="ghost" size="sm" aria-label="Next month">
          <IconChevronRight />
        </Button>
      </div>
      <CalendarGrid className={calendarGrid}>{(date) => <Day date={date} />}</CalendarGrid>
    </AriaCalendar>
  );
}

interface CalendarBaseProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** Names it for screen readers, such as "Day of the visit". */
  "aria-label": string;
  /** The first day allowed, as "2026-12-24". */
  minValue?: string;
  /** The last day allowed, as "2026-12-24". */
  maxValue?: string;
  /** Return true for days nobody can pick, such as ones that are full. A range can't go across them. */
  isDateUnavailable?: (date: string) => boolean;
  isDisabled?: boolean;
  /** Shows what is picked without letting anyone change it. */
  isReadOnly?: boolean;
  className?: string;
}

export interface CalendarDayProps extends CalendarBaseProps {
  /** Picks a first and last day instead of one, and shows two months. Values are then `{ start: "2026-12-24", end: "2026-12-31" }`. */
  isRange?: false;
  /** The day as "2026-12-24", or both days with `isRange`, when you control it yourself. Use with `onChange`. null is none. */
  value?: string | null;
  /** The day at the start, as "2026-12-24", or both days with `isRange`. */
  defaultValue?: string;
  /** Receives the day as "2026-12-24", or `{ start, end }` with `isRange` once both are picked. Not an event. */
  onChange?: (value: string) => void;
}

export interface CalendarRangeProps extends CalendarBaseProps {
  isRange: true;
  value?: DateRange | null;
  defaultValue?: DateRange;
  onChange?: (value: DateRange) => void;
}

export type CalendarProps = CalendarDayProps | CalendarRangeProps;

/** Months that are always visible, for picking a day, or a first and last day with `isRange`. In a form, use `DatePicker`, which can be typed in too. */
export function Calendar(props: CalendarProps) {
  const { ref, className, minValue, maxValue, isDateUnavailable } = props;
  const [min, max] = useMemo(() => [minValue ? parseDate(minValue) : undefined, maxValue ? parseDate(maxValue) : undefined], [minValue, maxValue]);
  const shared = {
    "aria-label": props["aria-label"],
    isDisabled: props.isDisabled,
    isReadOnly: props.isReadOnly,
    minValue: min,
    maxValue: max,
    isDateUnavailable: isDateUnavailable && ((day: { toString(): string }) => isDateUnavailable(day.toString())),
  };
  return (
    <div ref={ref} data-slot="calendar" data-testid={props["data-testid"]} className={join(calendarBox, className)}>
      {props.isRange ? (
        <RangeCalendarView
          {...shared}
          {...(props.value !== undefined && { value: toRange(props.value) })}
          defaultValue={toRange(props.defaultValue)}
          onChange={({ start, end }) => props.onChange?.({ start: start.toString(), end: end.toString() })}
        />
      ) : (
        <CalendarView
          {...shared}
          {...(props.value !== undefined && { value: props.value ? parseDate(props.value) : null })}
          defaultValue={props.defaultValue ? parseDate(props.defaultValue) : undefined}
          onChange={(day: CalendarDate | null) => day && props.onChange?.(day.toString())}
        />
      )}
    </div>
  );
}
