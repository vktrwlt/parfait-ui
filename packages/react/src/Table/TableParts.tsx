"use client";

import { table, tableCell, tableHeader, tableRow, tableScroller, visuallyHidden, type TableCellVariants } from "@parfait-ui/styles";
import { type ComponentPropsWithRef, type ReactNode, type TdHTMLAttributes } from "react";
import { useLocale } from "react-aria-components";
import { join, type OldTableProps, type TestId } from "../shared.js";
import { useScrollStop } from "../useScrollStop.js";

/** One column, and what its cells show. */
export interface TableColumnData<Row> {
  /** A short name that no other column has. In a `DataTable`, `defaultSort` uses it. */
  id: string;
  /** Its title. Still give one for a column of buttons: only screen readers say it. */
  title: string;
  /** What it shows, unless there is a `cell`. Leave it out for a column of buttons. */
  value?: (row: Row) => string | number | Date | null | undefined;
  /** How its numbers are written, such as `{ style: "currency", currency: "EUR" }`. */
  formatOptions?: Intl.NumberFormatOptions;
  /** What it shows, such as a `Badge` or a `Button`. */
  cell?: (row: Row) => ReactNode;
  /** Use "end" for numbers. */
  align?: "start" | "center" | "end";
  /** Names its row, usually the first. Screen readers repeat it for the others. */
  isRowHeader?: boolean;
}

export interface TableProps<Row = unknown> extends Omit<ComponentPropsWithRef<"table">, OldTableProps>, TestId {
  /** What the table lists, for screen readers. */
  "aria-label": string;
  /** The columns, and what each shows of a row. */
  columns?: TableColumnData<Row>[];
  /** The data, one object for each row. */
  rows?: readonly Row[];
  /** What tells one row from another, such as `(row) => row.id`. */
  getKey?: (row: Row) => string;
  /** The parts of `Table`, placed by hand. Only for what `columns` can't do, such as a row of totals. */
  children?: ReactNode;
}

/** The box around a table that scrolls sideways. What stands under the table in it is as wide as the box, not as the table. */
export function TableScroller({ label, children }: { label: string; children: ReactNode }) {
  const scroller = useScrollStop(label);
  return (
    <div ref={scroller} data-slot="table-scroller" className={tableScroller}>
      {children}
    </div>
  );
}

/** Rows and columns of data. Scrolls sideways when it is too wide. For a simple list, use `Stack as="ul"`. */
export function TableRoot<Row>({ className, "aria-label": label, columns = [], rows = [], getKey, children, ...props }: TableProps<Row>) {
  return (
    <TableScroller label={label}>
      <table data-slot="table" aria-label={label} {...props} className={join(table, className)}>
        {children ?? (
          <>
            <TableHeader>
              <TableRow>
                {columns.map((column) => (
                  <TableColumn key={column.id} align={column.align} aria-label={column.title}>
                    {column.value && column.title}
                  </TableColumn>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, i) => (
                <TableRow key={getKey?.(row) ?? i}>
                  {columns.map((column) => (
                    <TableCell key={column.id} align={column.align} isRowHeader={column.isRowHeader}>
                      <TableValue column={column} row={row} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </>
        )}
      </table>
    </TableScroller>
  );
}

type TableData = string | number | Date | null | undefined;
/** Nothing to show or sort by, which goes for a broken date too. */
export const isMissing = (value: TableData): value is null | undefined => value == null || (value instanceof Date && isNaN(value.getTime()));
/** Kept, because making one for every cell on every key press is slow. */
const formats = new Map<string, Intl.NumberFormat>();
export function numberFormat(locale: string, options?: Intl.NumberFormatOptions) {
  const key = locale + JSON.stringify(options);
  const format = formats.get(key) ?? new Intl.NumberFormat(locale, options);
  formats.set(key, format);
  return format;
}
/** Dates and numbers the way the person writes them. */
export const shownText = (value: TableData, locale: string, options?: Intl.NumberFormatOptions) =>
  isMissing(value)
    ? ""
    : value instanceof Date
      ? value.toLocaleDateString(locale)
      : typeof value === "number"
        ? numberFormat(locale, options).format(value)
        : value;

/** What a column shows of a row, with dates and numbers the way the person writes them. */
export function TableValue<Row>({ column, row }: { column: TableColumnData<Row>; row: Row }) {
  const { locale } = useLocale();
  if (column.cell) return column.cell(row);
  return shownText(column.value?.(row), locale, column.formatOptions);
}

export interface TableHeaderProps extends Omit<ComponentPropsWithRef<"thead">, OldTableProps>, TestId {}

/** Holds one `Table.Row` of `Table.Column`s. */
export function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead data-slot="table-header" {...props} className={join(tableHeader, className)} />;
}

export interface TableBodyProps extends Omit<ComponentPropsWithRef<"tbody">, OldTableProps>, TestId {}

/** Holds the `Table.Row`s of data. */
export function TableBody(props: TableBodyProps) {
  return <tbody data-slot="table-body" {...props} />;
}

export interface TableRowProps extends Omit<ComponentPropsWithRef<"tr">, OldTableProps>, TestId {
  /** Fills it in. Only for a row with a ticked checkbox, which is what tells screen readers. */
  isSelected?: boolean;
}

/** One row. */
export function TableRow({ className, isSelected, ...props }: TableRowProps) {
  return <tr data-slot="table-row" data-selected={isSelected || undefined} {...props} className={join(tableRow, className)} />;
}

export interface TableColumnProps extends Omit<ComponentPropsWithRef<"th">, OldTableProps>, TestId {
  /** Use "end" for numbers, here and in the column's cells. @default "start" */
  align?: TableCellVariants["align"];
}

/** A column's title. For a column of buttons, use an `aria-label` and no children. */
export function TableColumn({ align, className, "aria-label": label, children, ...props }: TableColumnProps) {
  return (
    <th data-slot="table-column" scope="col" {...props} className={join(tableCell({ kind: "column", align }), className)}>
      {/* Real text rather than an attribute, which some screen readers skip on table headers. */}
      {children ?? (label && <span className={visuallyHidden}>{label}</span>)}
    </th>
  );
}

export interface TableCellProps extends Omit<ComponentPropsWithRef<"td">, OldTableProps>, TestId {
  /** Use "end" for numbers. @default "start" */
  align?: TableCellVariants["align"];
  /** The cell that names its row, usually the first. Screen readers repeat it for the others. */
  isRowHeader?: boolean;
}

/** One value. */
export function TableCell({ align, isRowHeader, className, ...props }: TableCellProps) {
  const Tag = (isRowHeader ? "th" : "td") as "td";
  const scope = isRowHeader ? ({ scope: "row" } as TdHTMLAttributes<HTMLTableCellElement>) : undefined;
  return <Tag data-slot="table-cell" {...scope} {...props} className={join(tableCell({ kind: isRowHeader ? "rowHeader" : "cell", align }), className)} />;
}
