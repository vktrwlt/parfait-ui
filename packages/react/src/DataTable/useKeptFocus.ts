import { useEffect, useRef, type FocusEvent } from "react";

const canPress = "input:enabled, button:enabled, a[href]";
/** What opens over the page. While the focus is in one, that isn't finished. */
const opened = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';

interface Place {
  element: Element;
  /** Which row of the table's body, from 0, and which cell in it. Without them, it stood outside the rows. */
  row?: number;
  cell?: number;
}

/**
 * Keeps the place of someone with a keyboard when what they pressed goes away with its row, such as a "Delete" button
 * once nothing is ticked. Otherwise the focus falls back to the start of the page.
 *
 * From a row it goes to the same cell of the row that took its place, and from elsewhere to the first control of the table.
 */
export function useKeptFocus() {
  const root = useRef<HTMLDivElement>(null);
  const last = useRef<Place>(undefined);
  const frame = useRef(0);

  const move = ({ row, cell }: Place) => {
    const box = root.current;
    if (!box) return;
    const rows = box.querySelector("tbody")?.rows;
    const next = row === undefined || cell === undefined || !rows ? undefined : rows[Math.min(row, rows.length - 1)]?.cells[cell];
    const target =
      next?.querySelector<HTMLElement>(canPress) ??
      box.querySelector("table")?.querySelector<HTMLElement>(canPress) ??
      box.querySelector<HTMLElement>(canPress);
    (target ?? box).focus();
  };

  // After every render, since any of them can take away what had the focus.
  useEffect(() => {
    const place = last.current;
    if (!place || place.element.isConnected) return;
    const look = () => {
      const now = document.activeElement;
      // A dialog that asked first is still closing.
      if (now?.closest(opened)) return void (frame.current = requestAnimationFrame(look));
      last.current = undefined;
      // Anywhere else, the app or the person has moved it already.
      if (!now || now === document.body) move(place);
    };
    cancelAnimationFrame(frame.current);
    look();
  });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return {
    ref: root,
    tabIndex: -1,
    onFocus: ({ target }: FocusEvent) => {
      // React also passes on what happens in a dialog or menu opened from here.
      if (!root.current?.contains(target)) return;
      const cell = target.closest<HTMLTableCellElement>("td, th");
      const row = target.closest<HTMLTableRowElement>("tbody tr");
      last.current = { element: target, row: row?.sectionRowIndex, cell: row ? cell?.cellIndex : undefined };
    },
    onBlur: ({ target }: FocusEvent) => {
      // Someone who presses an empty part of the page has left. What was taken away hasn't.
      setTimeout(() => {
        if (last.current?.element === target && target.isConnected && document.activeElement === document.body) last.current = undefined;
      });
    },
  };
}
