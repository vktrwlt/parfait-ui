"use client";

import { calendarDay, calendarGrid, calendarHeader, calendarMonths, calendarRangeDay, calendarSpacer, calendarTitle } from "@parfait-ui/styles";
import { parseDate, type CalendarDate } from "@internationalized/date";
import { useContext } from "react";
import {
  CalendarCell,
  CalendarGrid,
  CalendarHeading,
  RangeCalendar as AriaRangeCalendar,
  RangeCalendarStateContext,
  type RangeCalendarProps as AriaRangeCalendarProps,
} from "react-aria-components";
import { Button } from "../Button/Button.js";
import { IconChevronLeft, IconChevronRight } from "@parfait-ui/icons";
import { useNarrow } from "../useNarrow.js";

/** The first and last day, both included, as "2026-12-24". */
export interface DateRange {
  /** The first day. */
  start: string;
  /** The last day, which counts too. */
  end: string;
}

/** Text in, dates out. Undefined and null mean different things to React Aria, so both pass through. Empty text is no date. */
export const toRange = (value: DateRange | null | undefined) =>
  value?.start && value.end ? { start: parseDate(value.start), end: parseDate(value.end) } : value === undefined ? undefined : null;

function Day({ date }: { date: CalendarDate }) {
  // Also while the second day is still being picked, and while the calendar is disabled.
  const range = useContext(RangeCalendarStateContext)?.highlightedRange;
  const isStart = !!range && range.start.compare(date) === 0;
  const isEnd = !!range && range.end.compare(date) === 0;
  const isInside = !!range && range.start.compare(date) < 0 && range.end.compare(date) > 0;
  return (
    <CalendarCell
      date={date}
      data-slot="range-day"
      data-start={isStart || undefined}
      data-end={isEnd || undefined}
      data-inside={isInside || undefined}
      className={`${calendarDay} ${calendarRangeDay}`}
    />
  );
}

/** Two months side by side, or one on a phone. */
export function RangeCalendarView(props: AriaRangeCalendarProps<CalendarDate>) {
  const months = useNarrow() ? [0] : [0, 1];
  return (
    <AriaRangeCalendar<CalendarDate>
      render={(dom) => <div {...dom} aria-disabled={props.isDisabled || undefined} data-readonly={props.isReadOnly || undefined} />}
      {...props}
      visibleDuration={{ months: months.length }}
      pageBehavior="single"
    >
      <div className={calendarMonths}>
        {months.map((month) => (
          <div key={month}>
            <div className={calendarHeader}>
              {month === 0 ? (
                <Button slot="previous" appearance="ghost" size="sm" aria-label="Previous month">
                  <IconChevronLeft />
                </Button>
              ) : (
                <span className={calendarSpacer} />
              )}
              <CalendarHeading offset={{ months: month }} className={calendarTitle} />
              {month === months.length - 1 ? (
                <Button slot="next" appearance="ghost" size="sm" aria-label="Next month">
                  <IconChevronRight />
                </Button>
              ) : (
                <span className={calendarSpacer} />
              )}
            </div>
            <CalendarGrid offset={{ months: month }} className={calendarGrid}>
              {(date) => <Day date={date} />}
            </CalendarGrid>
          </div>
        ))}
      </div>
    </AriaRangeCalendar>
  );
}
