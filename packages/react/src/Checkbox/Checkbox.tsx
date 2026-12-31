"use client";

import { checkboxMark, choice, choiceField, choiceHelp, choiceRequired, fieldDescription, fieldError } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { CheckboxButton, CheckboxField, FieldError, Text, type CheckboxFieldProps } from "react-aria-components";
import { IconCheck, IconMinus } from "@parfait-ui/icons";
import { join, readOnly, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

/** Smaller than its box, and as thick as other icons. */
const mark = { width: "75%", height: "75%" };

export interface CheckboxProps extends Omit<CheckboxFieldProps, "validate" | "children">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Its label. */
  children?: ReactNode;
  /** Help text under the label. */
  description?: ReactNode;
  /** Replaces the browser's message, which shows by itself when `isRequired` is not met. */
  errorMessage?: ReactNode;
  /** Whether it is ticked, when you control it yourself. Use with `onChange`. */
  isSelected?: boolean;
  /** Ticked at the start. */
  defaultSelected?: boolean;
  /** Receives true or false, not an event. */
  onChange?: (isSelected: boolean) => void;
  /** Shows a dash, for "some of these". Only a look: `isSelected` stays as it is. */
  isIndeterminate?: boolean;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

/** One yes or no choice, or picking several from a list. Its children are its label. Takes effect on submit. */
export function Checkbox({ className, children, description, errorMessage, isInvalid, ...props }: CheckboxProps) {
  return (
    <CheckboxField data-slot="checkbox" {...props} {...readOnly(props)} isInvalid={isInvalid || undefined} className={withClass(choiceField, className)}>
      <CheckboxButton data-slot="checkbox-button" className={choice}>
        {({ isSelected, isIndeterminate }) => (
          <>
            <span className={checkboxMark}>
              {isIndeterminate ? <IconMinus strokeWidth={3} style={mark} /> : isSelected && <IconCheck strokeWidth={3} style={mark} />}
            </span>
            {children && <span className={choiceRequired}>{children}</span>}
          </>
        )}
      </CheckboxButton>
      {description && (
        <Text slot="description" className={join(fieldDescription, choiceHelp)}>
          {description}
        </Text>
      )}
      <FieldError data-slot="checkbox-error" className={join(fieldError, choiceHelp)}>
        {errorMessage}
      </FieldError>
    </CheckboxField>
  );
}
