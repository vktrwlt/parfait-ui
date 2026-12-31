"use client";

import { field, fieldAction, fieldBare, fieldGroup, fieldIcon, fieldInput, fieldLeadingIcon } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { Button as AriaButton, Group, Input, SearchField as AriaSearchField, type SearchFieldProps as AriaSearchFieldProps } from "react-aria-components";
import { FieldLayout } from "../Field/FieldParts.js";
import { IconSearch, IconX } from "@parfait-ui/icons";
import type { FieldText } from "../options.js";
import { join, readOnly, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface SearchFieldProps extends Omit<AriaSearchFieldProps, "validate" | "type" | "children">, FieldText, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Shown while it is empty. Never the only label. */
  placeholder?: string;
  /** The parts of `SearchField`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** Receives the text on every key press. Not an event. */
  onChange?: (value: string) => void;
  /** Runs on Enter, with the text. */
  onSubmit?: (value: string) => void;
  /** Runs when the clear button or Escape empties it. */
  onClear?: () => void;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

/**
 * A search box with a clear button. Without a visible label, give it an `aria-label`.
 *
 * To pick one of a set of options, use `ComboBox`.
 */
export function SearchFieldRoot({ className, isInvalid, label, description, errorMessage, placeholder: example, children, ...props }: SearchFieldProps) {
  const placeholder = props.isReadOnly ? undefined : example;
  return (
    <AriaSearchField data-slot="search-field" {...props} {...readOnly(props)} isInvalid={isInvalid || undefined} className={withClass(field, className)}>
      {children ?? (
        <FieldLayout label={label} description={description} errorMessage={errorMessage}>
          <SearchFieldInput placeholder={placeholder} />
        </FieldLayout>
      )}
    </AriaSearchField>
  );
}

export interface SearchFieldInputProps extends TestId {
  placeholder?: string;
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** The box you type in. */
export function SearchFieldInput({ placeholder, className, "data-testid": testId }: SearchFieldInputProps) {
  return (
    <Group data-slot="search-field-input" data-testid={testId} className={join(`${fieldInput} ${fieldGroup}`, className)}>
      <IconSearch className={fieldLeadingIcon} />
      <Input placeholder={placeholder} className={fieldBare} />
      <AriaButton className={fieldAction}>
        <IconX className={fieldIcon} />
      </AriaButton>
    </Group>
  );
}
