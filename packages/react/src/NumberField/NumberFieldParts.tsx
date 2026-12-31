"use client";

import { field, fieldAction, fieldBare, fieldGroup, fieldIcon, fieldInput } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { Button as AriaButton, Group, Input, NumberField as AriaNumberField, type NumberFieldProps as AriaNumberFieldProps } from "react-aria-components";
import { FieldLayout } from "../Field/FieldParts.js";
import { IconMinus, IconPlus } from "@parfait-ui/icons";
import type { FieldText } from "../options.js";
import { join, readOnly, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface NumberFieldProps extends Omit<AriaNumberFieldProps, "validate" | "children">, FieldText, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Shown while it is empty. Never the only label. */
  placeholder?: string;
  /** The parts of `NumberField`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** Receives the number, or NaN when it is empty. Not an event. */
  onChange?: (value: number) => void;
  /** How it is written, such as `{ style: "currency", currency: "EUR" }`. */
  formatOptions?: Intl.NumberFormatOptions;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

/**
 * A number to type or step up and down.
 *
 * For digits that aren't an amount, such as a phone or card number, use `Field`. For a rough amount, `Slider`.
 */
export function NumberFieldRoot({ className, isInvalid, label, description, errorMessage, placeholder: example, children, ...props }: NumberFieldProps) {
  const placeholder = props.isReadOnly ? undefined : example;
  return (
    <AriaNumberField
      data-slot="number-field"
      {...props}
      {...readOnly(props)}
      // React Aria moves a number to its nearest limit and step, and a read-only one is shown as it is.
      {...(props.isReadOnly && { minValue: undefined, maxValue: undefined, step: undefined })}
      isInvalid={isInvalid || undefined}
      className={withClass(field, className)}
    >
      {children ?? (
        <FieldLayout label={label} description={description} errorMessage={errorMessage}>
          <NumberFieldInput placeholder={placeholder} />
        </FieldLayout>
      )}
    </AriaNumberField>
  );
}

export interface NumberFieldInputProps extends TestId {
  placeholder?: string;
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** The box, with buttons for less and more. */
export function NumberFieldInput({ placeholder, className, "data-testid": testId }: NumberFieldInputProps) {
  return (
    <Group data-slot="number-field-input" data-testid={testId} className={join(`${fieldInput} ${fieldGroup}`, className)}>
      <Input placeholder={placeholder} className={fieldBare} />
      <AriaButton slot="decrement" className={fieldAction}>
        <IconMinus className={fieldIcon} />
      </AriaButton>
      <AriaButton slot="increment" className={fieldAction}>
        <IconPlus className={fieldIcon} />
      </AriaButton>
    </Group>
  );
}
