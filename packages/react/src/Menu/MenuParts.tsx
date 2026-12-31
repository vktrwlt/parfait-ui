"use client";

import {
  popup,
  popupGroup,
  popupHeader,
  popupItem,
  popupItemCheck,
  popupItemEnd,
  popupItemIcon,
  popupItemText,
  popupList,
  popupSeparator,
  type PopupItemVariants,
} from "@parfait-ui/styles";
import { useCallback, useState, type ReactElement, type ReactNode, type Ref } from "react";
import {
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  MenuTrigger as AriaMenuTrigger,
  Header,
  Keyboard,
  MenuSection,
  Popover,
  Separator,
  SubmenuTrigger,
  type MenuItemProps as AriaMenuItemProps,
  type MenuProps as AriaMenuProps,
  type MenuTriggerProps as AriaMenuTriggerProps,
} from "react-aria-components";
import { OpensMenu } from "../Button/Button.js";
import { IconCheck, IconChevronRight } from "@parfait-ui/icons";
import { popupGap, usePopup, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

/** One action of a menu. */
export interface MenuAction {
  /** Its text. */
  label: string;
  /** Runs when it is picked, by mouse, touch or keyboard. */
  onAction?: () => void;
  /** Goes to a page instead of running `onAction`. */
  href?: string;
  /** `danger` for anything that deletes or removes. @default "neutral" */
  tone?: PopupItemVariants["tone"];
  /** Before the text. Decorative. */
  icon?: ReactNode;
  /** The keys that do the same, such as "Ctrl+S". Only shown: listen for them yourself. */
  shortcut?: string;
  isDisabled?: boolean;
  /** Names it, in a group where items can be picked. */
  value?: string;
  /** What typing finds it by, in place of its text. */
  textValue?: string;
  /** Opens these beside it, instead of doing something. One level is enough. */
  items?: MenuAction[];
}

/** Actions that belong together, with a line between groups. */
export interface MenuActionGroup extends Omit<MenuGroupProps, "children" | "title"> {
  /** Shown above the items. Without one, give an `aria-label`. */
  title?: string;
  /** The actions in this group. */
  items: MenuAction[];
}

/** What a menu holds. "separator" draws a line. */
export type MenuItems = (MenuAction | MenuActionGroup | "separator")[];

export interface MenuProps
  extends
    Omit<
      AriaMenuProps<object>,
      | "items"
      | "dependencies"
      | "renderEmptyState"
      | "onAction"
      | "disabledKeys"
      | "selectionMode"
      | "selectedKeys"
      | "defaultSelectedKeys"
      | "onSelectionChange"
      | "disallowEmptySelection"
      | "children"
    >,
    TestId {
  ref?: Ref<HTMLDivElement>;
  /** The `Button` that opens it. Its arrow comes by itself. */
  trigger?: ReactElement;
  /** Its actions, on their own or in groups. "separator" draws a line, such as before "Delete". */
  items?: MenuItems;
  /** The parts of `Menu`, placed by hand. Only for what `items` can't do. */
  children?: ReactNode;
  /** Whether it is open, when you control it yourself. Use with `onOpenChange`. */
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

/**
 * A list of actions that opens from a button.
 *
 * To pick a value in a form, use `Select`.
 */
export function MenuRoot({ className, trigger, items, children, isOpen, defaultOpen, onOpenChange, ...props }: MenuProps) {
  const { marker, overlay } = usePopup<HTMLElement>();
  const menu = (
    <>
      <span ref={marker} hidden />
      <Popover ref={overlay} data-slot="menu-popup" className={popup} placement="bottom start" offset={popupGap}>
        <AriaMenu data-slot="menu" {...props} className={withClass(popupList, className)}>
          {children ?? renderItems(items)}
        </AriaMenu>
      </Popover>
    </>
  );
  return trigger ? (
    <MenuTrigger isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger}
      {menu}
    </MenuTrigger>
  ) : (
    menu
  );
}

/** The parts for `items`. */
export const renderItems = (items: MenuItems = []): ReactNode =>
  items.map((item, i) => {
    if (item === "separator") return <MenuSeparator key={i} />;
    if (!("label" in item))
      return (
        <MenuGroup key={i} {...item}>
          {renderItems(item.items)}
        </MenuGroup>
      );
    const { label, items: inside, ...props } = item;
    return inside ? (
      <MenuSubmenu key={i} label={label} icon={props.icon} tone={props.tone} isDisabled={props.isDisabled} textValue={props.textValue}>
        {renderItems(inside)}
      </MenuSubmenu>
    ) : (
      <MenuItem key={i} {...props}>
        {label}
      </MenuItem>
    );
  });

export interface MenuTriggerProps extends Omit<AriaMenuTriggerProps, "trigger"> {}

/** Wraps a `Button` and the `Menu` it opens. */
export function MenuTrigger({ children, ...props }: MenuTriggerProps) {
  return (
    <AriaMenuTrigger {...props}>
      <OpensMenu value>{children}</OpensMenu>
    </AriaMenuTrigger>
  );
}

export interface MenuItemProps extends Omit<AriaMenuItemProps, "id" | "value" | "children">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Runs when it is picked, by mouse, touch or keyboard. */
  onAction?: () => void;
  /** Goes to a page instead of running `onAction`. */
  href?: string;
  /** `danger` for anything that deletes or removes. @default "neutral" */
  tone?: PopupItemVariants["tone"];
  /** Names it, inside a `Menu.Group` where items can be picked. */
  value?: string;
  /** Before the text. Decorative. */
  icon?: ReactNode;
  /** The keys that do the same, such as "Ctrl+S". Only shown: listen for them yourself. */
  shortcut?: string;
  /** Its text on its own. Needed when the children are more than plain text. */
  textValue?: string;
  children: ReactNode;
}

/** One action. */
export function MenuItem({ tone, value, icon, shortcut, children, textValue, className, ...props }: MenuItemProps) {
  return (
    <AriaMenuItem
      data-slot="menu-item"
      data-tone={tone}
      {...props}
      {...(value !== undefined && { id: value })}
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      className={withClass(popupItem({ tone }), className)}
    >
      {({ selectionMode, hasSubmenu }) => (
        <>
          {selectionMode !== "none" && <IconCheck className={popupItemCheck} />}
          {icon && <span className={popupItemIcon}>{icon}</span>}
          <span className={popupItemText}>{children}</span>
          {shortcut && <Keyboard className={popupItemEnd}>{shortcut}</Keyboard>}
          {hasSubmenu && <IconChevronRight className={popupItemEnd} />}
        </>
      )}
    </AriaMenuItem>
  );
}

export interface MenuGroupProps extends TestId {
  /** Shown above the items, and read out with them. Without one, give an `aria-label`. */
  title?: ReactNode;
  "aria-label"?: string;
  children: ReactNode;
  /** Items stay picked, with a check: one at a time, or any number. Give each a `value`. */
  selectionMode?: "single" | "multiple";
  /** The `value`s of the picked items, when you control them yourself. Use with `onChange`. */
  value?: string[];
  /** The items picked at the start. */
  defaultValue?: string[];
  /** Receives the `value`s of every picked item. */
  onChange?: (value: string[]) => void;
}

/** Items that belong together, with a line between groups. */
export function MenuGroup({ title, children, selectionMode, value, defaultValue, onChange, "aria-label": label, "data-testid": testId }: MenuGroupProps) {
  return (
    <MenuSection
      data-slot="menu-group"
      data-testid={testId}
      className={popupGroup}
      aria-label={label}
      selectionMode={selectionMode}
      {...(value && { selectedKeys: value })}
      defaultSelectedKeys={defaultValue}
      disallowEmptySelection={selectionMode === "single"}
      onSelectionChange={(keys) => onChange?.([...keys].map(String))}
    >
      {title && <Header className={popupHeader}>{title}</Header>}
      {children}
    </MenuSection>
  );
}

export interface MenuSubmenuProps extends TestId {
  /** The item that opens it. */
  label: string;
  /** Before the label. Decorative. */
  icon?: ReactNode;
  /** `danger` for anything that deletes or removes. @default "neutral" */
  tone?: PopupItemVariants["tone"];
  /** It stays in its place, but doesn't open. */
  isDisabled?: boolean;
  /** What typing finds it by, in place of its label. */
  textValue?: string;
  /** The `Menu.Item`s inside. */
  children: ReactNode;
}

/** An item that opens more items beside it. One level is enough: a second is hard to follow. */
export function MenuSubmenu({ label, children, ...props }: MenuSubmenuProps) {
  const { marker, overlay } = usePopup<HTMLElement>();
  // The first item inside lines up with this one, whatever the density. 1 is the border.
  const [edge, setEdge] = useState(0);
  const measure = useCallback(
    (item: HTMLElement | null) => {
      marker.current = item;
      const list = item?.closest('[role="menu"]');
      if (list) setEdge(parseFloat(getComputedStyle(list).paddingTop) + 1);
    },
    [marker],
  );
  return (
    <SubmenuTrigger>
      <MenuItem ref={measure} {...props}>
        {label}
      </MenuItem>
      <Popover ref={overlay} data-slot="menu-popup" className={popup} offset={2} crossOffset={-edge}>
        <AriaMenu className={popupList}>{children}</AriaMenu>
      </Popover>
    </SubmenuTrigger>
  );
}

/** A line between groups of items. */
export function MenuSeparator(props: TestId) {
  return <Separator data-slot="menu-separator" {...props} className={popupSeparator} />;
}
