"use client";

import { tab, tabList, tabPanel, tabRow, tabs, tabScroll } from "@parfait-ui/styles";
import { useCallback, useContext, useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import {
  Tab as AriaTab,
  TabList as AriaTabList,
  TabListStateContext,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
  type TabPanelProps,
  type TabProps,
  type TabsProps as AriaTabsProps,
} from "react-aria-components";
import { Button } from "../Button/Button.js";
import { IconChevronLeft, IconChevronRight } from "@parfait-ui/icons";
import { groupText } from "../groupText.js";
import { withClass } from "../withClass.js";
import type { TestId } from "../shared.js";

/** One tab, and what it shows. */
export interface TabItem {
  /** What `onChange` receives. */
  value: string;
  /** The tab's name. */
  label: ReactNode;
  /** What shows while it is open. */
  content?: ReactNode;
  /** Goes to a page instead. That page shows the content. */
  href?: string;
  isDisabled?: boolean;
}

export interface TabsProps
  extends
    Omit<
      AriaTabsProps,
      "children" | "aria-label" | "aria-labelledby" | "orientation" | "disabledKeys" | "selectedKey" | "defaultSelectedKey" | "onSelectionChange"
    >,
    TestId {
  ref?: Ref<HTMLDivElement>;
  /** Names the set for screen readers, such as "Project". Always give one with `items`. */
  "aria-label"?: string;
  /** The tabs, with what each shows. */
  items?: TabItem[];
  /** The parts of `Tabs`, placed by hand. Only for what `items` can't do. */
  children?: ReactNode;
  /** The open tab's `value`, when you control it yourself. Use with `onChange`. */
  value?: string;
  /** The tab open at the start. Without it, the first. */
  defaultValue?: string;
  /** Receives the tab's `value`, not an event. */
  onChange?: (value: string) => void;
}

/** Views of the same thing, one at a time. */
export function TabsRoot({ value, defaultValue, onChange, className, "aria-label": label, items, children, ...props }: TabsProps) {
  return (
    <AriaTabs
      data-slot="tabs"
      {...props}
      {...(value !== undefined && { selectedKey: value })}
      defaultSelectedKey={defaultValue}
      onSelectionChange={(key) => onChange?.(String(key))}
      className={withClass(tabs, className)}
    >
      {children ?? (
        <>
          <TabsList aria-label={label ?? ""}>
            {items?.map(({ value, label: name, href, isDisabled }) => (
              <TabsTab key={value} value={value} href={href} isDisabled={isDisabled}>
                {name}
              </TabsTab>
            ))}
          </TabsList>
          {items?.map(
            (item) =>
              item.content !== undefined && (
                <TabsPanel key={item.value} value={item.value}>
                  {item.content}
                </TabsPanel>
              ),
          )}
        </>
      )}
    </AriaTabs>
  );
}

export interface TabsListProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** Names the set for screen readers, such as "Project". */
  "aria-label": string;
  /** The `Tabs.Tab`s. */
  children: ReactNode;
  className?: string;
}

/** How much of each end an arrow covers. */
const covered = (list: Element) => parseFloat(getComputedStyle(list).scrollPaddingInlineStart) || 0;
const scroll = (list: Element, left: number, isSmooth: boolean) =>
  list.scrollBy({ left, behavior: isSmooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });

/** The row of tabs. Scrolls sideways when they don't fit, with an arrow at each end that has more. */
export function TabsList({ className, ...props }: TabsListProps) {
  const row = useRef<HTMLDivElement>(null);
  const selected = useContext(TabListStateContext)?.selectedKey;
  // By the sides of the screen, so reading right to left needs nothing of its own.
  const [more, setMore] = useState({ left: false, right: false });

  /** React Aria first draws a hidden copy, where the row has no tabs. */
  const findList = () => row.current?.querySelector("[role=tablist]");

  const update = useCallback(() => {
    const list = findList();
    if (!list) return;
    const hidden = list.scrollWidth - list.clientWidth;
    // Counts down from 0 when reading right to left.
    const before = getComputedStyle(list).direction === "rtl" ? hidden + list.scrollLeft : list.scrollLeft;
    const next = { left: before > 1, right: before < hidden - 1 };
    setMore((now) => (now.left === next.left && now.right === next.right ? now : next));
  }, []);
  // The tabs can change with any render.
  useEffect(update);

  const shown = useRef(selected);
  const seenWidth = useRef(0);
  useEffect(() => {
    /** Keeps the open tab in sight, and out from under an arrow. */
    const reveal = (isSmooth: boolean) => {
      const list = findList();
      const open = list?.querySelector("[aria-selected=true]");
      if (!list || !open) return;
      const [tab, area, edge] = [open.getBoundingClientRect(), list.getBoundingClientRect(), covered(list)];
      const [left, right] = [tab.left - area.left - edge, tab.right - area.right + edge];
      if (left < 0 || right > 0) scroll(list, left < 0 ? left : Math.min(left, right), isSmooth);
    };
    // It slides only when another tab is picked.
    reveal(shown.current !== selected);
    shown.current = selected;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry!.contentRect.width;
      // It also reports once at the start, which would cut the slide short.
      if (width !== seenWidth.current) reveal(false);
      seenWidth.current = width;
      update();
    });
    if (row.current) observer.observe(row.current);
    return () => observer.disconnect();
  }, [selected, update]);

  const move = (step: 1 | -1) => {
    const list = findList();
    // Nearly a whole view, so the last tab seen stays in sight.
    if (list) scroll(list, step * Math.max(list.clientWidth - 2 * covered(list), covered(list)), true);
  };
  return (
    <div ref={row} data-more-left={more.left || undefined} data-more-right={more.right || undefined} onScrollCapture={update} className={tabRow}>
      <AriaTabList data-slot="tabs-list" {...props} className={withClass(tabList, className)} />
      {/* For the mouse. The keyboard and screen readers reach every tab without them. */}
      {more.left && (
        <span aria-hidden data-side="left" className={tabScroll}>
          <Button appearance="ghost" size="sm" aria-label="Scroll left" excludeFromTabOrder preventFocusOnPress onPress={() => move(-1)}>
            <IconChevronLeft />
          </Button>
        </span>
      )}
      {more.right && (
        <span aria-hidden data-side="right" className={tabScroll}>
          <Button appearance="ghost" size="sm" aria-label="Scroll right" excludeFromTabOrder preventFocusOnPress onPress={() => move(1)}>
            <IconChevronRight />
          </Button>
        </span>
      )}
    </div>
  );
}

export interface TabsTabProps extends Omit<TabProps, "id">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Matches the `value` of its `Tabs.Panel`. */
  value: string;
}

/** One tab. Its children are its text. */
export function TabsTab({ value, className, children, ...props }: TabsTabProps) {
  return (
    <AriaTab data-slot="tabs-tab" {...props} id={value} className={withClass(tab, className)}>
      {typeof children === "function" ? children : groupText(children)}
    </AriaTab>
  );
}

export interface TabsPanelProps extends Omit<TabPanelProps, "id">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Matches the `value` of its `Tabs.Tab`. */
  value: string;
}

/** What one tab shows. Taken off the page while another is open. */
export function TabsPanel({ value, className, ...props }: TabsPanelProps) {
  return <AriaTabPanel data-slot="tabs-panel" {...props} id={value} className={withClass(tabPanel, className)} />;
}
