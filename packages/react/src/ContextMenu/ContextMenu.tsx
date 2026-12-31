"use client";

import { contextPoint } from "@parfait-ui/styles";
import { useEffect, useState, type ReactElement, type ReactNode } from "react";
import { Button, MenuTrigger } from "react-aria-components";
import { MenuRoot, type MenuItems } from "../Menu/MenuParts.js";
import { popupGap, type TestId } from "../shared.js";

export interface ContextMenuProps extends TestId {
  /** What can be right-clicked. */
  children: ReactNode;
  /** What the menu holds, as in `Menu`. */
  items?: MenuItems;
  /** A `Menu` with its parts placed by hand. Only for what `items` can't do. */
  menu?: ReactElement;
  /** Names the menu for screen readers, such as "Actions for Harbor". */
  "aria-label": string;
}

/**
 * Opens a `Menu` where someone right-clicks, or presses the keyboard's menu key or Shift+F10.
 *
 * iPhones have nothing like it and few people look for it, so offer the same actions from a button too.
 */
export function ContextMenu({ children, items, menu, "aria-label": label, "data-testid": testId }: ContextMenuProps) {
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const [isOpen, setOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    // The page takes no clicks while a menu is open, so a second right-click never reaches this area, or another one.
    const onContextMenu = (event: MouseEvent) => {
      if (event.defaultPrevented || (event.target as Element).closest('[data-slot="menu-popup"]')) return;
      const { clientX: x, clientY: y } = event;
      setOpen(false);
      const isOnArea = [...document.querySelectorAll('[data-slot="context-menu"]')].some((el) => {
        const box = el.getBoundingClientRect();
        return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
      });
      if (!isOnArea) return;
      event.preventDefault();
      // Once this menu is gone, the click goes to what is there.
      requestAnimationFrame(() =>
        document.elementFromPoint(x, y)?.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 2 })),
      );
    };
    document.addEventListener("contextmenu", onContextMenu);
    return () => document.removeEventListener("contextmenu", onContextMenu);
  }, [isOpen]);
  return (
    <div
      data-slot="context-menu"
      data-testid={testId}
      onContextMenu={(event) => {
        // The menu itself is a child in React, though not on the page.
        const target = event.target as Element;
        if (!event.currentTarget.contains(target)) return;
        event.preventDefault();
        // The menu opens at the pointer itself. From the keyboard there may be no point, so use the focused element.
        const box = target.getBoundingClientRect();
        const hasPoint = event.clientX || event.clientY;
        setPoint(hasPoint ? { x: event.clientX, y: event.clientY - popupGap } : { x: box.left, y: box.bottom });
        setOpen(true);
      }}
    >
      {children}
      {/* Only while open, or screen readers would find a button that does nothing. */}
      {isOpen && (
        <MenuTrigger isOpen onOpenChange={setOpen}>
          <Button excludeFromTabOrder aria-label={label} className={contextPoint} style={{ left: point.x, top: point.y }} />
          {menu ?? <MenuRoot items={items} />}
        </MenuTrigger>
      )}
    </div>
  );
}
