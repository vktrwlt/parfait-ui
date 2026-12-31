"use client";

import { choice, choiceField, choiceGroup, choiceHelp, fieldDescription, radioMark } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import {
  RadioButton,
  RadioField,
  RadioGroup as AriaRadioGroup,
  Text,
  type RadioGroupProps as AriaRadioGroupProps,
  type RadioFieldProps,
} from "react-aria-components";
import { FieldLayout } from "../Field/FieldParts.js";
import type { ChoiceOption, FieldText } from "../options.js";
import { join, readOnly, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, "orientation" | "validate" | "children">, FieldText, TestId {
  ref?: Ref<HTMLDivElement>;
  /** What can be picked. */
  options?: ChoiceOption[];
  /** The parts of `RadioGroup`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** The picked option's `value`, when you control it yourself. Use with `onChange`. */
  value?: string | null;
  /** The option picked at the start. */
  defaultValue?: string | null;
  /** Receives the option's `value`, not an event. */
  onChange?: (value: string) => void;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

/** Pick one of a few options that are all visible. For more than about five, use `Select`. */
export function RadioGroupRoot({ className, isInvalid, label, description, errorMessage, options, children, ...props }: RadioGroupProps) {
  return (
    <AriaRadioGroup data-slot="radio-group" {...props} {...readOnly(props)} isInvalid={isInvalid || undefined} className={withClass(choiceGroup, className)}>
      {children ?? (
        <FieldLayout label={label} description={description} errorMessage={errorMessage}>
          {options?.map(({ label: name, ...option }) => (
            <RadioGroupOption key={option.value} {...option}>
              {name}
            </RadioGroupOption>
          ))}
        </FieldLayout>
      )}
    </AriaRadioGroup>
  );
}

export interface RadioGroupOptionProps extends Omit<RadioFieldProps, "children">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Its label. */
  children?: ReactNode;
  /** Explains this option, under its label. */
  description?: ReactNode;
  /** What the form sends, and what `onChange` receives. */
  value: string;
}

/** One option. Its children are its label. */
export function RadioGroupOption({ className, children, description, ...props }: RadioGroupOptionProps) {
  return (
    <RadioField data-slot="radio" {...props} className={withClass(choiceField, className)}>
      <RadioButton data-slot="radio-button" className={choice}>
        <span className={radioMark} />
        {children && <span>{children}</span>}
      </RadioButton>
      {description && (
        <Text slot="description" className={join(fieldDescription, choiceHelp)}>
          {description}
        </Text>
      )}
    </RadioField>
  );
}
