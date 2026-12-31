"use client";

import { choiceGroup } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { CheckboxGroup as AriaCheckboxGroup, type CheckboxGroupProps as AriaCheckboxGroupProps } from "react-aria-components";
import { Checkbox } from "../Checkbox/Checkbox.js";
import { FieldError, FieldLayout, type FieldErrorProps } from "../Field/FieldParts.js";
import type { ChoiceOption, FieldText } from "../options.js";
import { readOnly, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, "validate" | "children">, FieldText, TestId {
  ref?: Ref<HTMLDivElement>;
  /** What can be ticked. */
  options?: ChoiceOption[];
  /** The parts of `CheckboxGroup`, placed by hand, with a `value` on each `Checkbox`. Only for what the other props can't do. */
  children?: ReactNode;
  /** The `value`s of the ticked boxes, when you control them yourself. Use with `onChange`. */
  value?: string[];
  /** The boxes ticked at the start. */
  defaultValue?: string[];
  /** Receives the `value`s of every ticked box, not an event. */
  onChange?: (value: string[]) => void;
  /** At least one must be ticked. */
  isRequired?: boolean;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

/**
 * Pick any of a few options that are all visible.
 *
 * For more than about eight options, use `MultiSelect`.
 */
export function CheckboxGroupRoot({ className, isInvalid, label, description, errorMessage, options, children, ...props }: CheckboxGroupProps) {
  return (
    <AriaCheckboxGroup
      data-slot="checkbox-group"
      {...props}
      {...readOnly(props)}
      isInvalid={isInvalid || undefined}
      className={withClass(choiceGroup, className)}
    >
      {children ?? (
        <FieldLayout label={label} description={description} errorMessage={errorMessage} error={CheckboxGroupError}>
          {options?.map(({ label: name, ...option }) => (
            <Checkbox key={option.value} {...option}>
              {name}
            </Checkbox>
          ))}
        </FieldLayout>
      )}
    </AriaCheckboxGroup>
  );
}

/** Shown only while the value is invalid. Leave it empty for the usual message. Children replace it. */
export function CheckboxGroupError({ children, ...props }: FieldErrorProps) {
  return (
    <FieldError {...props}>
      {/* The browser's own words are about a single box. */}
      {children ?? (({ validationDetails, defaultChildren }) => (validationDetails?.valueMissing ? "Choose at least one." : defaultChildren))}
    </FieldError>
  );
}
