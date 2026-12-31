"use client";

import {
  sidebar,
  sidebarBody,
  sidebarEnd,
  sidebarGroup,
  sidebarHeader,
  sidebarIcon,
  sidebarInDrawer,
  sidebarItem,
  sidebarLayout,
  sidebarLetter,
  sidebarName,
  sidebarPage,
  sidebarPageTop,
  sidebarText,
  sidebarTitle,
} from "@parfait-ui/styles";
import { createContext, useContext, useId, useState, type MouseEvent, type ReactNode } from "react";
import { Link } from "react-aria-components";
import { Button } from "../Button/Button.js";
import { DrawerRoot } from "../Drawer/DrawerParts.js";
import { Heading } from "../Heading/Heading.js";
import { IconPanelLeft } from "@parfait-ui/icons";
import { join, type TestId } from "../shared.js";
import { TooltipRoot, TooltipTrigger } from "../Tooltip/TooltipParts.js";
import { useNarrow } from "../useNarrow.js";

interface SidebarState {
  id: string;
  isNarrow: boolean;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}
const State = createContext<SidebarState | null>(null);
function useSidebar() {
  const state = useContext(State);
  if (!state) throw new Error("Sidebar needs a <Sidebar.Layout> around it and the page.");
  return state;
}

export interface SidebarLayoutProps extends TestId {
  /** The `Sidebar`, then the page. */
  children: ReactNode;
  /** Whether it starts wide. When closed, only its icons show. Phones always start closed. @default true */
  defaultOpen?: boolean;
  /** Called when it opens or closes on a wide screen. Use it to remember the choice. */
  onOpenChange?: (isOpen: boolean) => void;
  className?: string;
}

/** Puts the sidebar beside the page, and remembers whether it is open. */
export function SidebarLayout({ children, defaultOpen = true, onOpenChange, className, "data-testid": testId }: SidebarLayoutProps) {
  const id = useId();
  const isNarrow = useNarrow();
  const [isWide, setWide] = useState(defaultOpen);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const setOpen = (next: boolean) => {
    if (isNarrow) return setDrawerOpen(next);
    setWide(next);
    onOpenChange?.(next);
  };
  return (
    <State value={{ id, isNarrow, isOpen: isNarrow ? isDrawerOpen : isWide, setOpen }}>
      <div data-slot="sidebar-layout" data-testid={testId} className={join(sidebarLayout, className)}>
        {children}
      </div>
    </State>
  );
}

/** One page in the sidebar. */
export interface SidebarPage {
  /** The page's name. */
  label: string;
  href: string;
  /** All that shows when the sidebar is closed, so give every page its own. */
  icon: ReactNode;
  /** This is the page being shown. */
  isCurrent?: boolean;
  /** After the text, such as a count in a `Badge`. */
  end?: ReactNode;
}

/** Pages that belong together. */
export interface SidebarPages {
  /** Shown above them. */
  title: string;
  /** The pages in this group. */
  items: SidebarPage[];
}

export interface SidebarProps extends TestId {
  /** Names it for screen readers, such as "Main". */
  "aria-label": string;
  /** The pages, on their own or in groups with a `title`. Those on their own come first. */
  items?: (SidebarPage | SidebarPages)[];
  /** The name of the page being shown, at its top, beside the button that opens and closes the sidebar. */
  title?: ReactNode;
  /** The page beside it. In a `Sidebar.Layout`: the `Sidebar.Group`s, placed by hand, only for what `items` can't do. */
  children: ReactNode;
  /** Whether it starts wide. When closed, only its icons show. Phones always start closed. @default true */
  defaultOpen?: boolean;
  /** Called when it opens or closes on a wide screen. Use it to remember the choice. */
  onOpenChange?: (isOpen: boolean) => void;
  /** At the top: the app's name, or its logo. A long name is cut short, and when closed only its first letter shows. */
  header?: ReactNode;
  /** Takes the place of `header` when closed, such as a small logo. A `header` that isn't text needs one. */
  closedHeader?: ReactNode;
  /** Stays at the bottom, such as who is signed in. A `Button` there starts with a face or an icon: when closed, only that shows. */
  footer?: ReactNode;
  className?: string;
}

/**
 * The pages of an app, down the side. Closes to a row of icons, and on phones opens over the page.
 *
 * Goes around the whole app, with the page inside it.
 */
export function SidebarRoot({ items, title, children, defaultOpen, onOpenChange, ...props }: SidebarProps) {
  if (!items) return <SidebarPanel {...props}>{children}</SidebarPanel>;
  const alone = items.filter((item): item is SidebarPage => !("items" in item));
  return (
    <SidebarLayout defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <SidebarPanel {...props}>
        {alone.length > 0 && <SidebarGroup>{alone.map(renderPage)}</SidebarGroup>}
        {items.map(
          (item) =>
            "items" in item && (
              <SidebarGroup key={item.title} title={item.title}>
                {item.items.map(renderPage)}
              </SidebarGroup>
            ),
        )}
      </SidebarPanel>
      <main className={sidebarPage}>
        <div className={sidebarPageTop}>
          <SidebarToggle />
          {title && (
            <Heading level={1} size="titleLarge">
              {title}
            </Heading>
          )}
        </div>
        {children}
      </main>
    </SidebarLayout>
  );
}

const renderPage = ({ label, ...page }: SidebarPage) => (
  <SidebarItem key={page.href} {...page}>
    {label}
  </SidebarItem>
);

/** The sidebar itself: a column, or on phones a drawer. */
function SidebarPanel({
  "aria-label": label,
  children,
  header,
  closedHeader,
  footer,
  className,
  "data-testid": testId,
}: Pick<SidebarProps, "data-testid" | "aria-label" | "children" | "header" | "closedHeader" | "footer" | "className">) {
  const { id, isNarrow, isOpen, setOpen } = useSidebar();
  const isClosed = !isNarrow && !isOpen;
  let top = header;
  if (isClosed && closedHeader) top = closedHeader;
  else if (typeof header === "string")
    top = isClosed ? (
      <span role="img" aria-label={header} className={sidebarLetter}>
        {[...header.trim()][0]}
      </span>
    ) : (
      <span className={sidebarName}>{header}</span>
    );
  // All of it is in the landmark, also the name and the footer: a screen reader that goes from one to the next would miss them.
  const content = (
    <>
      {top && <div className={sidebarHeader}>{top}</div>}
      <div className={sidebarBody}>{children}</div>
      {footer && <div className={sidebarHeader}>{footer}</div>}
    </>
  );
  if (isNarrow) {
    // Any link leads to another page, also one in a menu that opens from here. It closes after the click:
    // a link that is gone by then loads the whole page, instead of letting the app's router change it.
    const closeOnLink = (event: MouseEvent) => (event.target as Element).closest("a[href]") && setTimeout(() => setOpen(false));
    return (
      <DrawerRoot aria-label={label} placement="start" isOpen={isOpen} onOpenChange={setOpen}>
        <nav id={id} aria-label={label} data-testid={testId} className={join(sidebarInDrawer, className)} onClickCapture={closeOnLink}>
          {content}
        </nav>
      </DrawerRoot>
    );
  }
  return (
    <nav id={id} aria-label={label} data-slot="sidebar" data-testid={testId} data-collapsed={isClosed || undefined} className={join(sidebar, className)}>
      {content}
    </nav>
  );
}

export interface SidebarGroupProps extends TestId {
  /** Shown above the items. */
  title?: string;
  /** The `Sidebar.Item`s. */
  children: ReactNode;
}

/** Pages that belong together. */
export function SidebarGroup({ title, children, "data-testid": testId }: SidebarGroupProps) {
  const id = useId();
  return (
    <div data-slot="sidebar-group" data-testid={testId}>
      {title && (
        <div id={id} className={sidebarTitle}>
          {title}
        </div>
      )}
      <ul aria-labelledby={title && id} className={sidebarGroup}>
        {children}
      </ul>
    </div>
  );
}

export interface SidebarItemProps extends TestId {
  href: string;
  /** All that shows when the sidebar is closed, so give every item its own. */
  icon: ReactNode;
  children: string;
  /** This is the page being shown. */
  isCurrent?: boolean;
  /** After the text, such as a count in a `Badge`. */
  end?: ReactNode;
}

/** One page. */
export function SidebarItem({ href, icon, children, isCurrent, end, "data-testid": testId }: SidebarItemProps) {
  const { isOpen } = useSidebar();
  return (
    <li>
      <TooltipTrigger isDisabled={isOpen}>
        <Link data-slot="sidebar-item" data-testid={testId} href={href} aria-current={isCurrent ? "page" : undefined} className={sidebarItem}>
          <span aria-hidden className={sidebarIcon}>
            {icon}
          </span>
          <span className={sidebarText}>{children}</span>
          {end && <span className={sidebarEnd}>{end}</span>}
        </Link>
        <TooltipRoot placement="end">{children}</TooltipRoot>
      </TooltipTrigger>
    </li>
  );
}

export interface SidebarToggleProps extends TestId {
  /** @default "Sidebar" */
  "aria-label"?: string;
}

/** The button that opens and closes it. Put it at the top of the page. */
export function SidebarToggle({ "aria-label": label = "Sidebar", "data-testid": testId }: SidebarToggleProps) {
  const { isOpen, setOpen } = useSidebar();
  return (
    <Button
      data-slot="sidebar-toggle"
      data-testid={testId}
      appearance="ghost"
      size="sm"
      aria-label={label}
      aria-expanded={isOpen}
      onPress={() => setOpen(!isOpen)}
    >
      <IconPanelLeft size="md" />
    </Button>
  );
}
