"use client";

import {
  dataTable,
  dataTableActions,
  dataTableBar,
  dataTableCheck,
  dataTableFrame,
  dataTableNoMatches,
  dataTableSearch,
  dataTableSort,
  dataTableStatus,
  dataTableTable,
  dataTableValue,
  empty as emptyBox,
  emptyActions,
  emptyText,
  emptyTitle,
  table,
} from "@parfait-ui/styles";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { Button as AriaButton, useFilter, useLocale } from "react-aria-components";
import { Button } from "../Button/Button.js";
import { Checkbox } from "../Checkbox/Checkbox.js";
import { IconArrowDown, IconArrowUp, IconChevronsUpDown } from "@parfait-ui/icons";
import { MenuGroup, MenuItem, MenuRoot, MenuTrigger } from "../Menu/MenuParts.js";
import { Pagination } from "../Pagination/Pagination.js";
import { SearchFieldInput, SearchFieldRoot } from "../SearchField/SearchFieldParts.js";
import { join, type TestId } from "../shared.js";
import { Skeleton } from "../Skeleton/Skeleton.js";
import {
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableScroller,
  TableRow,
  TableValue,
  isMissing,
  numberFormat,
  shownText,
  type TableColumnData,
} from "../Table/TableParts.js";
import { useKeptFocus } from "./useKeptFocus.js";

/** One column: its title, what its cells show, and how it sorts. */
export interface DataTableColumn<Row> extends TableColumnData<Row> {
  /** What it sorts and searches by, and shows unless there is a `cell`. Leave it out for a column of buttons. */
  value?: (row: Row) => string | number | Date | null | undefined;
  /** Turn sorting off for this column. @default true, when it has a `value` */
  isSortable?: boolean;
}

/** Which column the rows are sorted by, and which way. */
export interface DataTableSort {
  /** The `id` of the column. */
  column: string;
  /** "ascending" is A to Z, small to large, old to new. */
  direction: "ascending" | "descending";
}

export interface DataTableProps<Row> extends TestId {
  /** What it lists, for screen readers. */
  "aria-label": string;
  /** The columns, and what each shows of a row. */
  columns: DataTableColumn<Row>[];
  /** The data, one object for each row. */
  rows: Row[];
  /** What tells one row from another, such as `(row) => row.id`. */
  getKey: (row: Row) => string;
  /** The order at the start. */
  defaultSort?: DataTableSort;
  /** Shows a search box with this name, such as "Search projects". */
  searchLabel?: string;
  /** What to try when a search finds nothing, such as "Search by name or owner." */
  searchHelp?: ReactNode;
  /** The text to search for, when you control it yourself. Use with `onSearchChange`. */
  search?: string;
  /** Receives the text on every key press. */
  onSearchChange?: (search: string) => void;
  /** Shows this many rows at a time, with page buttons. */
  pageSize?: number;
  /** The page, from 1, when you control it yourself. Use with `onPageChange`. */
  page?: number;
  /** Receives the page to show. */
  onPageChange?: (page: number) => void;
  /** Adds a checkbox to every row. */
  isSelectable?: boolean;
  /** The keys of the ticked rows, when you control them yourself. Use with `onSelectionChange`. */
  selectedKeys?: string[];
  /** Receives the keys of every ticked row, on any page. */
  onSelectionChange?: (keys: string[]) => void;
  /** Takes the place of `actions` while rows are ticked, such as a "Delete" button. */
  selectionActions?: (keys: string[]) => ReactNode;
  /** Adds a menu to show and hide columns. */
  allowsHidingColumns?: boolean;
  /** Buttons above the table, at the end. */
  actions?: ReactNode;
  /** Shown when there are no rows at all, such as an `Empty`. */
  empty?: ReactNode;
  /** The first rows are on their way. */
  isLoading?: boolean;
  className?: string;
}

/** What a row is found by in a column: as it is shown, and as it is usually typed, such as "2026-12-24", "1250" or "€1234.50". */
function wordsFor<Row>({ value: valueOf, formatOptions }: DataTableColumn<Row>, row: Row, locale: string) {
  const value = valueOf?.(row);
  if (isMissing(value)) return [];
  const shown = shownText(value, locale, formatOptions);
  if (value instanceof Date) return [shown, value.toLocaleDateString("sv")];
  if (typeof value === "number") return [shown, String(value), numberFormat(locale, { ...formatOptions, useGrouping: false }).format(value)];
  return [shown];
}

/** Where a cell stands on a phone: on the first line of its row, or on a line of its own after the title of its column. */
const placeOf = <Row,>(column: DataTableColumn<Row>) =>
  column.isRowHeader ? { "data-place": "name" } : column.value ? { "data-title": column.title } : { "data-place": "buttons" };

/**
 * A `Table` that sorts, searches, picks rows and splits into pages by itself. All rows are given at once.
 */
export function DataTable<Row>({
  "aria-label": label,
  columns,
  rows,
  getKey,
  defaultSort,
  searchLabel,
  searchHelp,
  search: givenSearch,
  onSearchChange,
  pageSize,
  page: givenPage,
  onPageChange,
  isSelectable,
  selectedKeys,
  onSelectionChange,
  selectionActions,
  allowsHidingColumns,
  actions,
  empty,
  isLoading,
  className,
  "data-testid": testId,
}: DataTableProps<Row>) {
  const { locale } = useLocale();
  const { contains } = useFilter({ sensitivity: "base" });
  const [sort, setSort] = useState(defaultSort);
  const [ownSearch, setOwnSearch] = useState("");
  const [ownPage, setOwnPage] = useState({ page: 1, search: "" });
  const search = givenSearch ?? ownSearch;
  // Another search starts at the first page, whoever changed it.
  const wantedPage = givenPage ?? (ownPage.search === search ? ownPage.page : 1);
  const searchBox = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const kept = useKeptFocus();
  const [ownKeys, setOwnKeys] = useState<string[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  // Without the keys of rows that are gone, such as ones just deleted.
  const allKeys = new Set(rows.map(getKey));
  const picked = new Set((selectedKeys ?? ownKeys).filter((key) => allKeys.has(key)));
  const pick = (keys: Iterable<string>) => {
    const next = [...keys];
    setOwnKeys(next);
    onSelectionChange?.(next);
  };

  const setPage = (next: number) => {
    setOwnPage({ page: next, search });
    onPageChange?.(next);
  };
  const setSearch = (text: string) => {
    setOwnSearch(text);
    onSearchChange?.(text);
    if (wantedPage !== 1) onPageChange?.(1);
  };
  const clearSearch = () => {
    setSearch("");
    // The button goes away, and would take the focus with it.
    (searchBox.current?.querySelector("input") ?? status.current)?.focus();
  };

  const found = useMemo(() => {
    const matching = search ? rows.filter((row) => columns.some((c) => wordsFor(c, row, locale).some((text) => contains(text, search)))) : rows;
    const value = columns.find((c) => c.id === sort?.column)?.value;
    if (!sort || !value) return matching;
    const { compare } = new Intl.Collator(locale, { numeric: true });
    const sign = sort.direction === "ascending" ? 1 : -1;
    return [...matching].sort((x, y) => {
      const [a, b] = [value(x), value(y)];
      // Rows without a value stay at the end, both ways.
      if (isMissing(a) || isMissing(b)) return isMissing(a) ? (isMissing(b) ? 0 : 1) : -1;
      if (typeof a === "string" || typeof b === "string") return sign * compare(String(a), String(b));
      return sign * (Number(a) - Number(b));
    });
  }, [rows, columns, search, sort, locale, contains]);

  const pageCount = pageSize ? Math.max(1, Math.ceil(found.length / pageSize)) : 1;
  const page = Math.max(1, Math.min(wantedPage, pageCount));
  const shown = pageSize ? found.slice((page - 1) * pageSize, page * pageSize) : found;
  const shownKeys = shown.map(getKey);
  const pickedHere = shownKeys.filter((key) => picked.has(key)).length;
  const shownColumns = columns.filter((c) => c.isRowHeader || !hidden.includes(c.id));
  const canHide = columns.filter((c) => !c.isRowHeader).map((c) => c.id);
  const width = shownColumns.length + (isSelectable ? 1 : 0);

  if (!isLoading && !rows.length && empty)
    return (
      <div {...kept} data-slot="data-table" data-testid={testId} className={join(dataTableFrame, className)}>
        {empty}
      </div>
    );

  const nextSort = (column: string): DataTableSort => ({
    column,
    direction: sort?.column === column && sort.direction === "ascending" ? "descending" : "ascending",
  });
  const buttons = picked.size && selectionActions ? selectionActions([...picked]) : actions;
  return (
    <div {...kept} data-slot="data-table" data-testid={testId} aria-busy={isLoading || undefined} className={join(`${dataTableFrame} ${dataTable}`, className)}>
      {(searchLabel || buttons || allowsHidingColumns) && (
        <div className={dataTableBar}>
          {searchLabel && (
            <SearchFieldRoot ref={searchBox} aria-label={searchLabel} value={search} onChange={setSearch} className={dataTableSearch}>
              <SearchFieldInput placeholder={searchLabel} />
            </SearchFieldRoot>
          )}
          <div className={dataTableActions}>
            {buttons}
            {allowsHidingColumns && (
              <MenuTrigger>
                <Button appearance="secondary">Columns</Button>
                <MenuRoot aria-label="Columns">
                  <MenuGroup
                    aria-label="Columns"
                    selectionMode="multiple"
                    value={canHide.filter((id) => !hidden.includes(id))}
                    onChange={(shown) => setHidden(canHide.filter((id) => !shown.includes(id)))}
                  >
                    {columns
                      .filter((c) => !c.isRowHeader)
                      .map((c) => (
                        <MenuItem key={c.id} value={c.id}>
                          {c.title}
                        </MenuItem>
                      ))}
                  </MenuGroup>
                </MenuRoot>
              </MenuTrigger>
            )}
          </div>
        </div>
      )}
      <TableScroller label={label}>
        <table data-slot="table" aria-label={label} className={`${table} ${dataTableTable}`} role="table">
          {/* The roles are written out, because on a phone these aren't shown as a table, and some browsers then forget that they are one. */}
          <TableHeader role="rowgroup">
            <TableRow role="row">
              {isSelectable && (
                <TableColumn role="columnheader" style={{ width: 1 }}>
                  <Checkbox
                    aria-label={pageCount > 1 ? "Select this page" : "Select all"}
                    isSelected={pickedHere > 0 && pickedHere === shown.length}
                    isIndeterminate={pickedHere > 0 && pickedHere < shown.length}
                    isDisabled={!shown.length}
                    onChange={(on) => pick(on ? new Set([...picked, ...shownKeys]) : [...picked].filter((key) => !shownKeys.includes(key)))}
                    className={dataTableCheck}
                  />
                </TableColumn>
              )}
              {shownColumns.map((column) => {
                const isSorted = sort?.column === column.id;
                const Arrow = !isSorted ? IconChevronsUpDown : sort.direction === "ascending" ? IconArrowUp : IconArrowDown;
                return (
                  <TableColumn
                    key={column.id}
                    role="columnheader"
                    align={column.align}
                    aria-sort={isSorted ? sort.direction : undefined}
                    aria-label={column.title}
                  >
                    {column.value && column.isSortable !== false ? (
                      <AriaButton onPress={() => setSort(nextSort(column.id))} className={dataTableSort}>
                        {column.title}
                        <Arrow />
                      </AriaButton>
                    ) : (
                      column.value && column.title
                    )}
                  </TableColumn>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody role="rowgroup">
            {isLoading && !rows.length
              ? Array.from({ length: Math.min(pageSize ?? 5, 5) }, (_, i) => (
                  <TableRow key={i} role="row" data-empty="">
                    {isSelectable && (
                      <TableCell role="cell" data-place="tick">
                        <Skeleton />
                      </TableCell>
                    )}
                    {shownColumns.map((column) => (
                      <TableCell key={column.id} role="cell" {...placeOf(column)}>
                        <div className={dataTableValue}>
                          <Skeleton />
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : shown.map((row) => {
                  const key = getKey(row);
                  const header = columns.find((c) => c.isRowHeader);
                  return (
                    <TableRow key={key} role="row" isSelected={isSelectable && picked.has(key)}>
                      {isSelectable && (
                        <TableCell role="cell" data-place="tick">
                          <Checkbox
                            aria-label={`Select ${shownText(header?.value?.(row), locale, header?.formatOptions) || key}`}
                            isSelected={picked.has(key)}
                            onChange={(on) => pick(on ? [...picked, key] : [...picked].filter((k) => k !== key))}
                            className={dataTableCheck}
                          />
                        </TableCell>
                      )}
                      {shownColumns.map((column) => (
                        <TableCell
                          key={column.id}
                          role={column.isRowHeader ? "rowheader" : "cell"}
                          align={column.align}
                          isRowHeader={column.isRowHeader}
                          {...placeOf(column)}
                        >
                          <div className={dataTableValue}>
                            <TableValue column={column} row={row} />
                          </div>
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
            {!isLoading && !shown.length && !search && (
              <TableRow role="row" data-empty="">
                <TableCell role="cell" colSpan={width} align="center">
                  Nothing here yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </table>
        {!isLoading && !shown.length && search && (
          <div className={`${emptyBox} ${dataTableNoMatches}`}>
            <p className={emptyTitle}>No matches for “{search}”</p>
            {searchHelp && <div className={emptyText}>{searchHelp}</div>}
            <div className={emptyActions}>
              <Button appearance="secondary" onPress={clearSearch}>
                Clear search
              </Button>
            </div>
          </div>
        )}
      </TableScroller>
      {(pageSize || isSelectable || searchLabel || givenSearch !== undefined) && (
        <div className={dataTableBar}>
          <span ref={status} role="status" tabIndex={-1} className={dataTableStatus}>
            {isLoading ? "Loading" : `${picked.size ? `${picked.size} selected, ` : ""}${found.length} ${found.length === 1 ? "row" : "rows"}`}
          </span>
          {pageCount > 1 && <Pagination aria-label={`Pages of ${label}`} page={page} pageCount={pageCount} onChange={setPage} />}
        </div>
      )}
    </div>
  );
}
