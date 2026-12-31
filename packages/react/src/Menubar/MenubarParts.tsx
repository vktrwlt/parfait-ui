"use client";

import { button, buttonLabel, menubar, popup, popupList } from "@parfait-ui/styles";
import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useState, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { Button, Menu, MenuTrigger, Popover, Toolbar, useLocale } from "react-aria-components";
import { groupText } from "../groupText.js";
import { renderItems, type MenuItems } from "../Menu/MenuParts.js";
import { join, popupGap, usePopup, type TestId } from "../shared.js";

const OpenMenu = createContext<{ open: string | null; setOpen: (id: string | null) => void }>({ open: null, setOpen: () => {} });

/** One menu of the bar. */
export interface MenubarItem {
  /** The word in the bar. */
  label: string;
  /** What it opens, as in `Menu`. */
  items: MenuItems;
}

export interface MenubarProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** Names it for screen readers, such as "Document". */
  "aria-label": string;
  /** Its menus. */
  items?: MenubarItem[];
  /** The parts of `Menubar`, placed by hand. Only for what `items` can't do. */
  children?: ReactNode;
  className?: string;
}

/** A row of menus, such as File, Edit and View, for apps with many commands. For moving between pages, use `NavigationMenu`. */
export function MenubarRoot({ className, items, children, ...props }: MenubarProps) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <OpenMenu value={{ open, setOpen }}>
      <Toolbar data-slot="menubar" {...props} className={join(menubar, className)}>
        {children ??
          items?.map((menu) => (
            <MenubarMenu key={menu.label} label={menu.label}>
              {renderItems(menu.items)}
            </MenubarMenu>
          ))}
      </Toolbar>
    </OpenMenu>
  );
}

export interface MenubarMenuProps extends TestId {
  /** The word in the bar. */
  label: string;
  /** The same parts as a `Menu`: `Menu.Item`, `Menu.Group`, `Menu.Submenu`. */
  children: ReactNode;
}

/** One menu of the bar. */
export function MenubarMenu({ label, children, "data-testid": testId }: MenubarMenuProps) {
  const id = useId();
  const { open, setOpen } = useContext(OpenMenu);
  const { marker, overlay } = usePopup<HTMLElement>();
  const { direction } = useLocale();
  // The gap is below the bar, not below the button in it, and the space between those follows the density.
  const [edge, setEdge] = useState(0);
  const isOpen = open === id;
  useLayoutEffect(() => {
    const bar = isOpen && marker.current?.closest('[data-slot="menubar"]');
    const word = bar && bar.querySelector(`[data-menu="${id}"]`);
    if (word) setEdge(bar.getBoundingClientRect().bottom - word.getBoundingClientRect().bottom);
  }, [isOpen, id, marker]);

  /** A press on a word of the bar opens or closes a menu by itself. Closing this one first would open it again. */
  const isOutside = useCallback(
    (pressed: Element) => !pressed.closest("[data-menu]") || !marker.current?.closest('[data-slot="menubar"]')?.contains(pressed),
    [marker],
  );
  useEffect(() => {
    if (!isOpen) return;
    // The page stays usable beside an open menu, so React Aria doesn't close it for a press there.
    const onPointerDown = ({ target }: PointerEvent) => {
      if (target instanceof Element && isOutside(target) && !target.closest('[data-slot="menu-popup"]')) setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen, isOutside, setOpen]);

  /** Left and right go to the menu beside this one. */
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const item = event.target as Element;
    const forward = (event.key === "ArrowRight") === (direction === "ltr");
    // These belong to submenus: into one, or back out of it.
    if ((forward && item.getAttribute("aria-haspopup")) || !event.currentTarget.contains(item)) return;
    const all = [...(marker.current?.closest('[data-slot="menubar"]')?.querySelectorAll("[data-menu]") ?? [])];
    const next = all[(all.findIndex((el) => el.getAttribute("data-menu") === id) + (forward ? 1 : -1) + all.length) % all.length];
    if (!next) return;
    event.preventDefault();
    event.stopPropagation();
    setOpen(next.getAttribute("data-menu"));
  };

  return (
    <MenuTrigger isOpen={isOpen} onOpenChange={(willOpen) => setOpen(willOpen ? id : null)}>
      <Button
        data-menu={id}
        data-slot="menubar-menu"
        data-testid={testId}
        // Once one is open, pointing at another is enough.
        onHoverStart={() => open !== null && open !== id && setOpen(id)}
        // Touch and the keyboard close it by themselves.
        onPressStart={({ pointerType }) => isOpen && pointerType !== "touch" && pointerType !== "keyboard" && setOpen(null)}
        className={button({ appearance: "ghost", size: "sm" })}
      >
        <span className={buttonLabel}>{groupText(label)}</span>
      </Button>
      <span ref={marker} hidden />
      <Popover
        ref={overlay}
        isNonModal
        shouldCloseOnInteractOutside={isOutside}
        data-slot="menu-popup"
        className={popup}
        placement="bottom start"
        offset={popupGap + edge}
      >
        <div onKeyDownCapture={onKeyDown}>
          <Menu className={popupList}>{children}</Menu>
        </div>
      </Popover>
    </MenuTrigger>
  );
}
