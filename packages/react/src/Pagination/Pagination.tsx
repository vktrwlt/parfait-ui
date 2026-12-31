"use client";

import { button, buttonLabel, centeredText, pagination, paginationGap } from "@parfait-ui/styles";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Button, Link } from "react-aria-components";
import { IconChevronLeft, IconChevronRight } from "@parfait-ui/icons";
import type { TestId } from "../shared.js";

export interface PaginationProps extends TestId {
  /** The page shown now, from 1. */
  page: number;
  /** How many pages there are. */
  pageCount: number;
  /** Receives the page to show. For pages with their own address, use `getHref`. */
  onChange?: (page: number) => void;
  /** Makes them links, such as `(page) => "/projects?page=" + page`. */
  getHref?: (page: number) => string;
  /** Names it for screen readers. @default "Pages" */
  "aria-label"?: string;
  className?: string;
}

/** The first, the last, and the ones around this. 0 is a gap. Always as many, so buttons don't move under the pointer. */
function pagesAround(page: number, count: number) {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, 0, count];
  if (page >= count - 3) return [1, 0, count - 4, count - 3, count - 2, count - 1, count];
  return [1, 0, page - 1, page, page + 1, 0, count];
}

/** Moves through the pages of a long list. For a short one, show everything. */
export function Pagination({ page, pageCount, onChange, getHref, "aria-label": label = "Pages", className, "data-testid": testId }: PaginationProps) {
  const nav = useRef<HTMLElement>(null);
  /** The page an arrow was pressed for. */
  const wanted = useRef<number>(undefined);
  useLayoutEffect(() => {
    // At the first and last page that arrow turns off, which would drop the focus.
    const now = document.activeElement;
    const isLost = now === document.body || now?.matches(":disabled");
    if (isLost && wanted.current === page && (page === 1 || page === pageCount)) nav.current?.querySelector<HTMLElement>("[aria-current]")?.focus();
    wanted.current = undefined;
  }, [page, pageCount]);
  const go = (to: number, name: string, content: ReactNode) => {
    const isCurrent = to === page;
    const isDisabled = to < 1 || to > pageCount;
    const shared = {
      "aria-label": name,
      isDisabled,
      onPress: () => {
        wanted.current = typeof content === "number" ? undefined : to;
        if (!isCurrent) onChange?.(to);
      },
      className: button({ appearance: isCurrent ? "secondary" : "ghost", size: "sm", isIconOnly: true }),
      children: <span className={buttonLabel}>{content}</span>,
    };
    return getHref && !isDisabled ? (
      <Link {...shared} aria-current={isCurrent ? "page" : undefined} href={getHref(to)} style={{ textDecoration: "none" }} />
    ) : (
      <Button {...shared} aria-current={isCurrent ? "page" : undefined} />
    );
  };
  return (
    <nav ref={nav} data-slot="pagination" data-testid={testId} aria-label={label} className={className}>
      <ul className={pagination}>
        <li>{go(page - 1, "Previous page", <IconChevronLeft />)}</li>
        {pagesAround(page, pageCount).map((n, i) => (
          <li key={n || `gap-${i}`}>
            {n ? (
              go(n, `Page ${n}`, <span className={centeredText}>{n}</span>)
            ) : (
              <span aria-hidden className={paginationGap}>
                <span className={centeredText}>…</span>
              </span>
            )}
          </li>
        ))}
        <li>{go(page + 1, "Next page", <IconChevronRight />)}</li>
      </ul>
    </nav>
  );
}
