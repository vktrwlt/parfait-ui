"use client";

import { button, buttonGroup, buttonLabel, toggleButton, type ButtonVariants } from "@parfait-ui/styles";
import { createContext, useContext, type ReactNode, type Ref } from "react";
import {
  ToggleButton as AriaToggleButton,
  ToggleButtonGroup,
  type ToggleButtonGroupProps,
  type ToggleButtonProps as AriaToggleButtonProps,
} from "react-aria-components";
import { isIcon } from "../Button/Button.js";
import { groupText } from "../groupText.js";
import { withClass } from "../withClass.js";
import type { TestId } from "../shared.js";

const Size = createContext<ButtonVariants["size"]>("md");

/** One button of the group. */
export interface ToggleOption {
  /** What `onChange` receives. */
  value: string;
  /** Its word. With `isIconOnly`, only screen readers say it. */
  label: string;
  /** Before the word. */
  icon?: ReactNode;
  isDisabled?: boolean;
}

export interface ToggleGroupProps
  extends
    Omit<
      ToggleButtonGroupProps,
      "children" | "orientation" | "selectionMode" | "selectedKeys" | "defaultSelectedKeys" | "onSelectionChange" | "disallowEmptySelection"
    >,
    TestId {
  ref?: Ref<HTMLDivElement>;
  /** Names the group for screen readers. */
  "aria-label": string;
  /** What can be pressed. */
  options?: ToggleOption[];
  /** Shows each option's `icon` without its word. Only for icons everyone knows, such as bold. */
  isIconOnly?: boolean;
  /** The parts of `ToggleGroup`, placed by hand. Only for what `options` can't do. */
  children?: ReactNode;
  /** The `value`s of the pressed ones, when you control them yourself. Use with `onChange`. */
  value?: string[];
  /** The ones pressed at the start. */
  defaultValue?: string[];
  /** Receives the `value`s of the pressed ones, not an event. A list even when only one can be. */
  onChange?: (value: string[]) => void;
  /** Any number can be pressed. Without it, one. */
  allowsMultiple?: boolean;
  /** At least one always stays pressed, such as for a choice of view. */
  isRequired?: boolean;
  /** @default "md" */
  size?: ButtonVariants["size"];
}

/** Pick one of a few views, or turn several options on and off, such as list or board. In a form, use `RadioGroup`. */
export function ToggleGroupRoot({
  value,
  defaultValue,
  onChange,
  allowsMultiple,
  isRequired,
  size = "md",
  options,
  isIconOnly,
  children,
  className,
  ...props
}: ToggleGroupProps) {
  return (
    <Size value={size}>
      <ToggleButtonGroup
        data-slot="toggle-group"
        {...props}
        selectionMode={allowsMultiple ? "multiple" : "single"}
        {...(value && { selectedKeys: value })}
        defaultSelectedKeys={defaultValue}
        disallowEmptySelection={isRequired}
        onSelectionChange={(keys) => onChange?.([...keys].map(String))}
        className={withClass(buttonGroup, className)}
      >
        {children ??
          options?.map(({ label, icon, ...option }) =>
            isIconOnly ? (
              <ToggleGroupItem key={option.value} {...option} aria-label={label}>
                {icon}
              </ToggleGroupItem>
            ) : (
              <ToggleGroupItem key={option.value} {...option}>
                {icon}
                {label}
              </ToggleGroupItem>
            ),
          )}
      </ToggleButtonGroup>
    </Size>
  );
}

export interface ToggleGroupItemProps extends Omit<AriaToggleButtonProps, "id" | "children" | "isSelected" | "defaultSelected" | "onChange">, TestId {
  ref?: Ref<HTMLButtonElement>;
  /** What the group's `onChange` receives. */
  value: string;
  /** Its words, or an icon with an `aria-label`. */
  children: ReactNode;
}

/** One button of the group. */
export function ToggleGroupItem({ value, className, children, ...props }: ToggleGroupItemProps) {
  const size = useContext(Size);
  return (
    <AriaToggleButton
      data-slot="button"
      data-appearance="secondary"
      {...props}
      id={value}
      className={withClass(
        `${button({ appearance: "secondary", size, isIconOnly: isIcon(children, props["aria-label"]) || undefined })} ${toggleButton}`,
        className,
      )}
    >
      <span className={buttonLabel}>{groupText(children)}</span>
    </AriaToggleButton>
  );
}
