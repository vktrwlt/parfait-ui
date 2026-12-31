"use client";

import {
  checkboxMark,
  field,
  fieldInput,
  popup,
  popupItem,
  popupItemChoice,
  popupItemText,
  popupList,
  selectChevron,
  selectTrigger,
  selectValue,
} from "@parfait-ui/styles";
import { useContext, type ReactNode, type Ref } from "react";
import {
  Button as AriaButton,
  ListBox,
  ListBoxItem,
  Popover,
  Select as AriaSelect,
  SelectValue,
  type SelectProps as AriaSelectProps,
} from "react-aria-components";
import { FieldLayout } from "../Field/FieldParts.js";
import { IconCheck, IconChevronDown } from "@parfait-ui/icons";
import type { FieldText, Option, OptionGroup } from "../options.js";
import { PickedText, ReadOnlySelect, renderOptions, type SelectInputProps, type SelectOptionProps } from "../Select/SelectParts.js";
import { join, popupGap, readOnly, useOpen, usePopup, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

/** Smaller than its box, and as thick as other icons. */
const mark = { width: "75%", height: "75%" };

export interface MultiSelectProps
  extends
    Omit<
      AriaSelectProps<object, "multiple">,
      | "value"
      | "defaultValue"
      | "onChange"
      | "selectedKey"
      | "defaultSelectedKey"
      | "onSelectionChange"
      | "selectionMode"
      | "validate"
      | "placeholder"
      | "disabledKeys"
      | "allowsEmptyCollection"
      | "shouldCloseOnSelect"
      | "children"
    >,
    FieldText,
    TestId {
  ref?: Ref<HTMLDivElement>;
  /** What can be picked, on its own or in groups with a `title`. */
  options?: (Option | OptionGroup)[];
  /** The parts of `MultiSelect`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** Shown until something is picked. @default "Choose any" */
  placeholder?: string;
  /** The picked options' `value`s, when you control them yourself. Use with `onChange`. */
  value?: string[];
  /** The options picked at the start. */
  defaultValue?: string[];
  /** Receives every picked `value`, not an event. */
  onChange?: (value: string[]) => void;
  /** Shows the value without letting anyone change it. They can still reach it, and a form still sends it. */
  isReadOnly?: boolean;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

/**
 * Pick several options from a list that opens. Stays open while picking.
 *
 * For a few options, `CheckboxGroup` shows them all at once. In a form, each pick is sent under the same name.
 */
export function MultiSelectRoot({
  className,
  isInvalid,
  onChange,
  label,
  description,
  errorMessage,
  options,
  placeholder,
  children,
  isReadOnly,
  ...props
}: MultiSelectProps) {
  const open = useOpen({ ...props, isReadOnly });
  return (
    <ReadOnlySelect value={isReadOnly ? props : null}>
      <AriaSelect<object, "multiple">
        data-slot="multi-select"
        {...props}
        {...readOnly({ isReadOnly, isRequired: props.isRequired })}
        {...open}
        selectionMode="multiple"
        isInvalid={isInvalid || undefined}
        onChange={(value) => onChange?.(value.map(String))}
        className={withClass(field, className)}
      >
        {children ?? (
          <FieldLayout label={label} description={description} errorMessage={errorMessage}>
            <MultiSelectInput placeholder={placeholder}>{renderOptions(options, MultiSelectOption)}</MultiSelectInput>
          </FieldLayout>
        )}
      </AriaSelect>
    </ReadOnlySelect>
  );
}

export interface MultiSelectInputProps extends Omit<SelectInputProps, "placeholder" | "children"> {
  /** Shown until something is picked. @default "Choose any" */
  placeholder?: string;
  /** The `MultiSelect.Option`s. */
  children: SelectInputProps["children"];
}

/** The box you press, which lists what is picked, and the options it opens. */
export function MultiSelectInput({ placeholder = "Choose any", children, className, "data-testid": testId }: MultiSelectInputProps) {
  const { marker, overlay } = usePopup<HTMLElement>();
  const isReadOnly = !!useContext(ReadOnlySelect);
  return (
    <>
      {isReadOnly ? (
        <PickedText slot="multi-select-input" data-testid={testId} className={className} />
      ) : (
        <AriaButton data-slot="multi-select-input" data-testid={testId} className={join(`${fieldInput} ${selectTrigger}`, className)}>
          <SelectValue className={selectValue}>
            {({ isPlaceholder, state }) => (isPlaceholder ? placeholder : state.selectedItems.map((item) => item.textValue).join(", "))}
          </SelectValue>
          <IconChevronDown className={selectChevron} />
        </AriaButton>
      )}
      <span ref={marker} hidden />
      <Popover ref={overlay} data-slot="multi-select-popup" className={popup} offset={popupGap}>
        <ListBox className={popupList}>{children}</ListBox>
      </Popover>
    </>
  );
}

export interface MultiSelectOptionProps extends SelectOptionProps {}

/** One option, with a checkbox. Its children are its text. */
export function MultiSelectOption({ value, children, textValue, className, ...props }: MultiSelectOptionProps) {
  return (
    <ListBoxItem
      data-slot="multi-select-option"
      {...props}
      id={value}
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      className={withClass(popupItem(), className)}
    >
      {({ isSelected }) => (
        <span className={popupItemChoice} data-selected={isSelected || undefined}>
          <span className={checkboxMark}>{isSelected && <IconCheck strokeWidth={3} style={mark} />}</span>
          <span className={popupItemText}>{children}</span>
        </span>
      )}
    </ListBoxItem>
  );
}
