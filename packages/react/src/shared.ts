import { useCallback, useEffect, useRef, useState, type CSSProperties, type HTMLAttributes } from "react";
import type { Token } from "./ownTokens.js";

/** Every component that draws something takes it, and puts it on its outer element, or on the window it opens. */
export interface TestId {
  /** For tests. Try role and name first. */
  "data-testid"?: string;
}

/**
 * Props of a plain element, without the ones HTML dropped long ago. TypeScript would accept
 * `color="muted"` on anything, and it would do nothing.
 */
export type HtmlProps<T> = Omit<HTMLAttributes<T>, "color"> & TestId;
/** The same for table parts, where the old ones set spacing and size past the design system. */
export type OldTableProps = "color" | "align" | "bgcolor" | "border" | "cellPadding" | "cellSpacing" | "frame" | "height" | "rules" | "valign" | "width";

/**
 * Between what opens and what it opens from, in pixels: every list, menu, calendar, popover and tooltip. Enough to see
 * two things, and the focus ring between them. The same in every density, like the ring.
 */
export const popupGap = 8;

/** A token that an app defined is CSS. One of ours is a name, such as "muted". */
export const isOwnToken = (value: unknown): value is string => typeof value === "string" && /^(var|light-dark)\(/.test(value);

/** `color` of a text: one of ours for its class, or one of the app's for `style`. */
export const textColor = <T extends string>(color: T | Token<"fg"> | undefined, style: CSSProperties | undefined) =>
  isOwnToken(color) ? { style: { color, ...style } } : { color: color as T | undefined, style };

export const join = (own: string, extra?: string) => (extra ? `${own} ${extra}` : own);

/**
 * Dialogs, menus and lists render at the end of <body>, outside any section they were opened from,
 * so they copy that section's theme, brand, density, language and direction. The page's own are inherited as usual.
 *
 * Put `marker` on a hidden element where the component is used, and `overlay` on what opens.
 */
export function useCopiedTheme<T extends HTMLElement>() {
  const marker = useRef<HTMLElement>(null);
  const overlay = useCallback((element: T | null) => {
    for (const name of ["data-theme", "data-brand", "data-density", "lang", "dir"]) {
      const section = marker.current?.closest(`[${name}]`);
      if (element && section && section !== document.documentElement) element.setAttribute(name, section.getAttribute(name)!);
    }
  }, []);
  return { marker, overlay };
}

/**
 * React Aria places a popup before it limits its height, and the scrollbar that brings can make it wider. This moves it
 * back, so the edge that lines up with what it opened from still does, and none of it is outside the window.
 */
function keepInLine(popup: HTMLElement, align: "start" | "end") {
  const observer = new ResizeObserver(() => {
    const { style } = popup;
    const look = getComputedStyle(popup);
    style.translate = "";
    style.overflow = "hidden";
    const width = popup.offsetWidth;
    style.overflow = "";
    const extra = popup.offsetWidth - width;
    if (extra <= 0) return;
    const side = popup.dataset.placement;
    const isOnRight = side === "left" || (side !== "right" && (look.direction === "rtl") === (align === "start"));
    const box = popup.getBoundingClientRect();
    const outside = Math.min(box.right + popupMargin - document.documentElement.clientWidth, extra);
    const back = Math.min(isOnRight ? extra : outside, box.left - popupMargin);
    if (back > 0) style.translate = `${-back}px`;
  });
  observer.observe(popup);
  return () => observer.disconnect();
}
/** What React Aria leaves between a popup and the edge of the window. */
const popupMargin = 12;

/** `useCopiedTheme` for what can scroll beside the thing it opens from. `align` is the side that lines up. */
export function usePopup<T extends HTMLElement>(align: "start" | "end" = "start") {
  const { marker, overlay: copyTheme } = useCopiedTheme<T>();
  const overlay = useCallback(
    (element: T | null) => {
      copyTheme(element);
      if (element) return keepInLine(element, align);
    },
    [copyTheme, align],
  );
  return { marker, overlay };
}

/**
 * For the outer part of every input, after its other props. The styles read `data-readonly`. What nobody can change
 * can't be required either: the browser would stop the form with nothing to do about it.
 */
export const readOnly = ({ isReadOnly, isRequired }: { isReadOnly?: boolean; isRequired?: boolean }) => ({
  "data-readonly": isReadOnly || undefined,
  isRequired: isRequired && !isReadOnly,
});

interface Opening {
  isReadOnly?: boolean;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

/**
 * Whether the list or calendar of an input is open. Kept here, for React Aria doesn't close it when the input becomes
 * read-only, and Alt with the down arrow opens a read-only calendar.
 */
export function useOpen({ isReadOnly = false, isOpen, defaultOpen = false, onOpenChange }: Opening) {
  const [own, setOwn] = useState(defaultOpen);
  const current = isOpen ?? own;
  const latest = useRef({ current, onOpenChange });
  useEffect(() => {
    latest.current = { current, onOpenChange };
  });
  useEffect(() => {
    if (!isReadOnly || !latest.current.current) return;
    // Or it would open by itself once the value can be changed again.
    setOwn(false);
    latest.current.onOpenChange?.(false);
  }, [isReadOnly]);
  return {
    isOpen: !isReadOnly && current,
    onOpenChange: (next: boolean) => {
      if (isReadOnly) return;
      setOwn(next);
      onOpenChange?.(next);
    },
  };
}

/**
 * `isInvalid` for dates and times. React Aria checks their limits even while they are read-only, and an old date would
 * stop the form with nothing to do about it. It reads `false` as "valid, whatever the limits say".
 */
export const uncheckedWhenReadOnly = ({ isInvalid, isReadOnly }: { isInvalid?: boolean; isReadOnly?: boolean }) =>
  isInvalid || (isReadOnly ? false : undefined);
