"use client";

import { tooltip } from "@parfait-ui/styles";
import type { ReactElement, ReactNode, Ref } from "react";
import {
  Tooltip as AriaTooltip,
  TooltipTrigger as AriaTooltipTrigger,
  type TooltipProps as AriaTooltipProps,
  type TooltipTriggerComponentProps,
} from "react-aria-components";
import { popupGap, useCopiedTheme, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface TooltipProps extends Pick<AriaTooltipProps, "className">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** The `Button` or `Link` it belongs to. */
  trigger?: ReactElement;
  /** Whether it shows, when you control it yourself. Use with `onOpenChange`. */
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** A few words. */
  children: ReactNode;
  /** Which side it opens on, if there is room. @default "top" */
  placement?: "top" | "bottom" | "start" | "end";
}

/**
 * A few words that show while pointing at or focusing a button, such as what an icon does.
 *
 * It can't be opened by touch, so never put anything needed in it. The button still needs its own
 * `aria-label`. For more than words, use `Popover`.
 */
export function TooltipRoot({ className, placement = "top", trigger, isOpen, defaultOpen, onOpenChange, ...props }: TooltipProps) {
  const { marker, overlay } = useCopiedTheme<HTMLDivElement>();
  const tip = (
    <>
      <span ref={marker} hidden />
      <AriaTooltip ref={overlay} data-slot="tooltip" {...props} placement={placement} offset={popupGap} className={withClass(tooltip, className)} />
    </>
  );
  return trigger ? (
    <TooltipTrigger isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger}
      {tip}
    </TooltipTrigger>
  ) : (
    tip
  );
}

export interface TooltipTriggerProps extends Pick<TooltipTriggerComponentProps, "isOpen" | "defaultOpen" | "onOpenChange" | "isDisabled"> {
  /** The `Button` or `Link`, then its `Tooltip`. */
  children: ReactNode;
}

/** Wraps a `Button` or `Link` and its `Tooltip`. */
export function TooltipTrigger(props: TooltipTriggerProps) {
  return <AriaTooltipTrigger delay={500} {...props} />;
}
