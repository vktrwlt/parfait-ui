"use client";

import { field, fieldAction, fieldBare, fieldGroup, fieldArrow, fieldInput, popup, popupEmpty, popupList } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { Button as AriaButton, ComboBox as AriaComboBox, Group, Input, ListBox, Popover, type ComboBoxProps as AriaComboBoxProps } from "react-aria-components";
import { FieldLayout } from "../Field/FieldParts.js";
import { IconChevronDown } from "@parfait-ui/icons";
import type { FieldText, Option, OptionGroup } from "../options.js";
import { renderOptions, SelectOption } from "../Select/SelectParts.js";
import { join, popupGap, readOnly, usePopup, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface ComboBoxProps
  extends
    Omit<
      AriaComboBoxProps<object>,
      | "value"
      | "defaultValue"
      | "onChange"
      | "selectedKey"
      | "defaultSelectedKey"
      | "onSelectionChange"
      | "selectionMode"
      | "validate"
      | "disabledKeys"
      | "allowsEmptyCollection"
      | "defaultItems"
      | "items"
      | "formValue"
      | "shouldFocusWrap"
      | "children"
    >,
    FieldText,
    TestId {
  ref?: Ref<HTMLDivElement>;
  /** What can be picked, on its own or in groups with a `title`. */
  options?: (Option | OptionGroup)[];
  /** The parts of `ComboBox`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** Shown while it is empty. Never the only label. */
  placeholder?: string;
  /** Shown when nothing matches. @default "No matches" */
  emptyMessage?: ReactNode;
  /** The picked option's `value`, when you control it yourself. Use with `onChange`. null is none. */
  value?: string | null;
  /** The option picked at the start. */
  defaultValue?: string;
  /** Receives the option's `value`, or null when the text is cleared. Not an event. */
  onChange?: (value: string | null) => void;
  /** The text typed so far, when you control it yourself, such as to search on a server. */
  inputValue?: string;
  /** Receives the text on every key press. */
  onInputChange?: (text: string) => void;
  /** Keep text that matches no option. The form then sends the text, not the option's `value`. */
  allowsCustomValue?: boolean;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

/**
 * Type to find one option in a long list.
 *
 * For fewer than about ten options, `Select` is simpler.
 */
export function ComboBoxRoot({
  className,
  isInvalid,
  onChange,
  label,
  description,
  errorMessage,
  options,
  placeholder: example,
  emptyMessage,
  children,
  ...props
}: ComboBoxProps) {
  const placeholder = props.isReadOnly ? undefined : example;
  return (
    <AriaComboBox
      data-slot="combo-box"
      {...props}
      {...readOnly(props)}
      allowsEmptyCollection
      isInvalid={isInvalid || undefined}
      onChange={(value) => onChange?.(value === null ? null : String(value))}
      className={withClass(field, className)}
    >
      {children ?? (
        <FieldLayout label={label} description={description} errorMessage={errorMessage}>
          <ComboBoxInput placeholder={placeholder} emptyMessage={emptyMessage}>
            {renderOptions(options, SelectOption)}
          </ComboBoxInput>
        </FieldLayout>
      )}
    </AriaComboBox>
  );
}

export interface ComboBoxInputProps extends TestId {
  placeholder?: string;
  /** Shown when nothing matches. @default "No matches" */
  emptyMessage?: ReactNode;
  /** The `ComboBox.Option`s. */
  children: ReactNode;
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** The box you type in, and the list of matches it opens. Put every `ComboBox.Option` inside. */
export function ComboBoxInput({ placeholder, emptyMessage = "No matches", children, className, "data-testid": testId }: ComboBoxInputProps) {
  const { marker, overlay } = usePopup<HTMLElement>();
  return (
    <>
      <Group data-slot="combo-box-input" data-testid={testId} className={join(`${fieldInput} ${fieldGroup}`, className)}>
        <Input placeholder={placeholder} className={fieldBare} />
        <AriaButton className={fieldAction}>
          <IconChevronDown className={fieldArrow} />
        </AriaButton>
      </Group>
      <span ref={marker} hidden />
      <Popover ref={overlay} data-slot="combo-box-popup" className={popup} offset={popupGap}>
        <ListBox className={popupList} renderEmptyState={() => <div className={popupEmpty}>{emptyMessage}</div>}>
          {children}
        </ListBox>
      </Popover>
    </>
  );
}
