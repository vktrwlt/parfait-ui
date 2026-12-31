"use client";

import { popover, popup } from "@parfait-ui/styles";
import type { ReactElement, ReactNode } from "react";
import { Dialog, DialogTrigger, Popover as AriaPopover, type DialogProps, type DialogTriggerProps } from "react-aria-components";
import { withTrigger } from "../Dialog/DialogParts.js";
import { join, popupGap, usePopup, type TestId } from "../shared.js";

export interface PopoverProps extends Omit<DialogProps, "role" | "children">, TestId {
  /** Names it for screen readers. */
  "aria-label": string;
  /** The `Button` that opens it. */
  trigger?: ReactElement;
  /** What is in it. */
  children: ReactNode;
  /** Whether it is open, when you control it yourself. Use with `onOpenChange`. */
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** Which side of the button it opens on, if there is room. @default "bottom start" */
  placement?: "bottom start" | "bottom" | "bottom end" | "top start" | "top" | "top end";
}

/**
 * A small box that opens next to a button and leaves the page usable, such as for filters or details.
 *
 * Closes on Escape and a click outside. A `Button` with `slot="close"` inside closes it too. For
 * actions use `Menu`, and for something that must be answered `Dialog`.
 */
export function PopoverRoot({ placement = "bottom start", className, trigger, isOpen, defaultOpen, onOpenChange, ...props }: PopoverProps) {
  const { marker, overlay } = usePopup<HTMLElement>(placement.endsWith("end") ? "end" : "start");
  return withTrigger(trigger, { isOpen, defaultOpen, onOpenChange }, (state) => (
    <>
      <span ref={marker} hidden />
      <AriaPopover {...state} ref={overlay} data-slot="popover-popup" className={popup} placement={placement} offset={popupGap}>
        <Dialog data-slot="popover" {...props} className={join(popover, className)} />
      </AriaPopover>
    </>
  ));
}

export interface PopoverTriggerProps extends DialogTriggerProps {}

/** Wraps a `Button` and the `Popover` it opens. */
export function PopoverTrigger(props: PopoverTriggerProps) {
  return <DialogTrigger {...props} />;
}
