"use client";

import { disclosure, disclosureChevron, disclosureGroup, disclosureHeading, disclosurePanel, disclosureTrigger } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import {
  Button as AriaButton,
  Disclosure as AriaDisclosure,
  DisclosureGroup as AriaDisclosureGroup,
  DisclosurePanel as AriaDisclosurePanel,
  Heading,
  type DisclosureGroupProps as AriaDisclosureGroupProps,
  type DisclosureProps as AriaDisclosureProps,
  type DisclosurePanelProps as AriaDisclosurePanelProps,
} from "react-aria-components";
import { IconChevronDown } from "@parfait-ui/icons";
import { withClass } from "../withClass.js";
import type { TestId } from "../shared.js";

export interface DisclosureProps extends Omit<AriaDisclosureProps, "id" | "children">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** What you press. Always visible. */
  title?: ReactNode;
  /** The title's place in the page's outline, one below the heading above it. @default 3 */
  level?: 2 | 3 | 4;
  /** What it shows and hides. Without a `title`: the parts of `Disclosure`, placed by hand, only for what the other props can't do. */
  children?: ReactNode;
  /** Names it, for a `Disclosure.Group` that says which are open. */
  value?: string;
  /** Whether it is open, when you control it yourself. Use with `onExpandedChange`. */
  isExpanded?: boolean;
  /** Open at the start. In a group, use the group's `defaultValue`. */
  defaultExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
}

/** A title that shows or hides what is under it. For several, such as questions and answers, use `Disclosure.Group`. */
export function DisclosureRoot({ value, className, title, level, children, ...props }: DisclosureProps) {
  return (
    <AriaDisclosure data-slot="disclosure" {...props} id={value} className={withClass(disclosure, className)}>
      {title == null ? (
        children
      ) : (
        <>
          <DisclosureTitle level={level}>{title}</DisclosureTitle>
          <DisclosurePanel>{children}</DisclosurePanel>
        </>
      )}
    </AriaDisclosure>
  );
}

export interface DisclosureTitleProps extends TestId {
  children: ReactNode;
  /** Its place in the page's outline, one below the heading above it. @default 3 */
  level?: 2 | 3 | 4;
  className?: string;
}

/** What you press. Always visible. */
export function DisclosureTitle({ children, level = 3, className, "data-testid": testId }: DisclosureTitleProps) {
  return (
    <Heading level={level} className={disclosureHeading}>
      <AriaButton slot="trigger" data-slot="disclosure-title" data-testid={testId} className={withClass(disclosureTrigger, className)}>
        <span>{children}</span>
        <IconChevronDown className={disclosureChevron} />
      </AriaButton>
    </Heading>
  );
}

export interface DisclosurePanelProps extends AriaDisclosurePanelProps, TestId {
  ref?: Ref<HTMLDivElement>;
}

/** What it shows and hides. The browser's own page search can still find text inside. */
export function DisclosurePanel({ className, ...props }: DisclosurePanelProps) {
  return <AriaDisclosurePanel data-slot="disclosure-panel" {...props} className={withClass(disclosurePanel, className)} />;
}

/** One title, and what it shows and hides. */
export interface DisclosureItem {
  /** Names it, for `defaultValue`, `value` and `onChange` of the group. */
  value?: string;
  title: ReactNode;
  content: ReactNode;
  isDisabled?: boolean;
}

export interface DisclosureGroupProps extends Pick<AriaDisclosureGroupProps, "className" | "isDisabled" | "id">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** The titles, with what each shows and hides. */
  items?: DisclosureItem[];
  /** The titles' place in the page's outline, one below the heading above them. @default 3 */
  level?: 2 | 3 | 4;
  /** `Disclosure`s placed by hand. Only for what `items` can't do. */
  children?: ReactNode;
  /** The open ones' `value`s, when you control them yourself. Use with `onChange`. */
  value?: string[];
  /** The ones open at the start. */
  defaultValue?: string[];
  /** Receives the open ones' `value`s, not an event. */
  onChange?: (value: string[]) => void;
  /** Without it, opening one closes the others. */
  allowsMultipleExpanded?: boolean;
}

/** Several, with lines between. */
export function DisclosureGroup({ value, defaultValue, onChange, className, items, level, children, ...props }: DisclosureGroupProps) {
  return (
    <AriaDisclosureGroup
      data-slot="disclosure-group"
      {...props}
      {...(value && { expandedKeys: value })}
      defaultExpandedKeys={defaultValue}
      onExpandedChange={(keys) => onChange?.([...keys].map(String))}
      className={withClass(disclosureGroup, className)}
    >
      {children ??
        items?.map(({ content, ...item }, i) => (
          <DisclosureRoot key={item.value ?? i} level={level} {...item}>
            {content}
          </DisclosureRoot>
        ))}
    </AriaDisclosureGroup>
  );
}
