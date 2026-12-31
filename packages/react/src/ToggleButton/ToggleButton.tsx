"use client";

import { button, buttonLabel, toggleButton, type ButtonVariants } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { ToggleButton as AriaToggleButton, type ToggleButtonProps as AriaToggleButtonProps } from "react-aria-components";
import { isIcon } from "../Button/Button.js";
import { groupText } from "../groupText.js";
import { withClass } from "../withClass.js";
import type { TestId } from "../shared.js";

export interface ToggleButtonProps extends Omit<AriaToggleButtonProps, "children" | "id">, TestId {
  ref?: Ref<HTMLButtonElement>;
  children: ReactNode;
  /** `ghost` for a row of icons, such as in an editor. @default "secondary" */
  appearance?: "secondary" | "ghost";
  /** @default "md" */
  size?: ButtonVariants["size"];
  /** Whether it is on, when you control it yourself. Use with `onChange`. */
  isSelected?: boolean;
  /** On at the start. */
  defaultSelected?: boolean;
  /** Receives true or false, not an event. */
  onChange?: (isSelected: boolean) => void;
}

/**
 * A button that stays pressed until it is pressed again, such as bold text or a favorite.
 *
 * Keep its words the same in both states. For a setting, use `Switch`. For picking one of a few, `ToggleGroup`.
 */
export function ToggleButton({ appearance = "secondary", size, className, children, ...props }: ToggleButtonProps) {
  return (
    <AriaToggleButton
      data-slot="button"
      data-appearance={appearance}
      {...props}
      className={withClass(`${button({ appearance, size, isIconOnly: isIcon(children, props["aria-label"]) || undefined })} ${toggleButton}`, className)}
    >
      <span className={buttonLabel}>{groupText(children)}</span>
    </AriaToggleButton>
  );
}
