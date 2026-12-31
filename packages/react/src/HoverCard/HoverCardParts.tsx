"use client";

import { hoverCard, popup } from "@parfait-ui/styles";
import type { ReactElement, ReactNode, Ref } from "react";
import { Tooltip as AriaTooltip, TooltipTrigger } from "react-aria-components";
import { join, popupGap, usePopup, type TestId } from "../shared.js";

export interface HoverCardProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** The `Link` or `Button` it belongs to. */
  trigger?: ReactElement;
  /** Whether it shows, when you control it yourself. Use with `onOpenChange`. */
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** Text and pictures only. Links and buttons in it can't be reached by keyboard. */
  children: ReactNode;
  /** Which side it opens on, if there is room. @default "bottom" */
  placement?: "top" | "bottom" | "start" | "end";
  className?: string;
}

/**
 * A preview of what a link leads to, shown while pointing at it or focusing it, such as a person's details.
 *
 * It can't be opened by touch, so show nothing here that isn't on the linked page. For a few words use
 * `Tooltip`, and for anything to press `Popover`.
 */
export function HoverCardRoot({
  children,
  placement = "bottom",
  className,
  trigger,
  isOpen,
  defaultOpen,
  onOpenChange,
  "data-testid": testId,
}: HoverCardProps) {
  const { marker, overlay } = usePopup<HTMLDivElement>();
  const card = (
    <>
      <span ref={marker} hidden />
      <AriaTooltip
        ref={overlay}
        data-slot="hover-card"
        data-testid={testId}
        placement={placement}
        offset={popupGap}
        className={join(`${popup} ${hoverCard}`, className)}
      >
        {children}
      </AriaTooltip>
    </>
  );
  return trigger ? (
    <HoverCardTrigger isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger}
      {card}
    </HoverCardTrigger>
  ) : (
    card
  );
}

export interface HoverCardTriggerProps {
  /** The `Link` or `Button`, then its `HoverCard`. */
  children: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

/** Wraps a `Link` or `Button` and its `HoverCard`. */
export function HoverCardTrigger(props: HoverCardTriggerProps) {
  return <TooltipTrigger delay={600} closeDelay={200} {...props} />;
}
