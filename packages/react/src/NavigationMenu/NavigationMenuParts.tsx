"use client";

import { button, buttonArrow, buttonLabel, navigationLink, navigationMenu, navigationPages, navigationPanel, popup } from "@parfait-ui/styles";
import { useState, type ReactNode } from "react";
import { Button, Dialog, DialogTrigger, Link, Popover } from "react-aria-components";
import { groupText } from "../groupText.js";
import { Item } from "../Item/Item.js";
import { IconChevronDown } from "@parfait-ui/icons";
import { popupGap, usePopup, type TestId } from "../shared.js";

const look = `${button({ appearance: "ghost" })} ${navigationLink}`;

/** A page in the bar, or a word that opens more pages. */
export interface NavigationMenuItem {
  /** The word in the bar. */
  label: string;
  /** The page it goes to. */
  href?: string;
  /** This is the page being shown. */
  isCurrent?: boolean;
  /** Opens these, in place of going to a page. */
  items?: NavigationMenuPage[];
}

/** A page in a menu, with room to describe it. */
export interface NavigationMenuPage {
  /** The page's name. */
  label: string;
  href: string;
  /** A few words about it. */
  description?: ReactNode;
  /** Before the text: an icon or a small `Image`. */
  media?: ReactNode;
}

export interface NavigationMenuProps extends TestId {
  /** Names it for screen readers, such as "Main". */
  "aria-label": string;
  /** The pages, and menus of more pages. */
  items?: NavigationMenuItem[];
  /** The parts of `NavigationMenu`, placed by hand. Only for what `items` can't do. */
  children?: ReactNode;
  className?: string;
}

/** The links across the top of a site. For many pages, or an app, use `Sidebar`. For actions, `Menubar`. */
export function NavigationMenuRoot({ items, children, className, ...props }: NavigationMenuProps) {
  return (
    <nav data-slot="navigation-menu" {...props} className={className}>
      <ul className={navigationMenu}>
        {children ??
          items?.map(({ label, href = "", isCurrent, items: pages }) =>
            pages ? (
              <NavigationMenuMenu key={label} label={label}>
                {pages.map((page) => (
                  <Item key={page.href} href={page.href} title={page.label} media={page.media}>
                    {page.description}
                  </Item>
                ))}
              </NavigationMenuMenu>
            ) : (
              <NavigationMenuLink key={label} href={href} isCurrent={isCurrent}>
                {label}
              </NavigationMenuLink>
            ),
          )}
      </ul>
    </nav>
  );
}

export interface NavigationMenuLinkProps extends TestId {
  href: string;
  /** This is the page being shown. */
  isCurrent?: boolean;
  children: ReactNode;
}

/** A page. */
export function NavigationMenuLink({ href, isCurrent, children, "data-testid": testId }: NavigationMenuLinkProps) {
  return (
    <li>
      <Link data-slot="navigation-menu-link" data-testid={testId} href={href} aria-current={isCurrent ? "page" : undefined} className={look}>
        <span className={buttonLabel}>{groupText(children)}</span>
      </Link>
    </li>
  );
}

export interface NavigationMenuMenuProps extends TestId {
  /** The word in the bar. */
  label: string;
  /** `Item`s with an `href`. */
  children: ReactNode;
}

/** Opens more links, with room to describe each. Opens on a press, so it works by touch and never by accident. */
export function NavigationMenuMenu({ label, children, "data-testid": testId }: NavigationMenuMenuProps) {
  const [isOpen, setOpen] = useState(false);
  const { marker, overlay } = usePopup<HTMLElement>();
  return (
    <li>
      <DialogTrigger isOpen={isOpen} onOpenChange={setOpen}>
        <Button data-slot="navigation-menu-menu" data-testid={testId} className={look}>
          <span className={buttonLabel}>{groupText([label, <IconChevronDown key="icon" className={buttonArrow} />])}</span>
        </Button>
        <span ref={marker} hidden />
        <Popover ref={overlay} className={popup} placement="bottom start" offset={popupGap}>
          {/* Routers change the page without loading it, which would leave this open. */}
          <Dialog aria-label={label} className={navigationPanel}>
            <div className={navigationPages} onClick={(event) => (event.target as Element).closest("a") && setOpen(false)}>
              {children}
            </div>
          </Dialog>
        </Popover>
      </DialogTrigger>
    </li>
  );
}
