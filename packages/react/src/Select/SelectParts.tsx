"use client";

import {
  field,
  fieldInput,
  popup,
  popupGroup,
  popupHeader,
  popupItem,
  popupItemCheck,
  popupItemText,
  popupList,
  selectChevron,
  selectTrigger,
  selectValue,
} from "@parfait-ui/styles";
import { createContext, useContext, type ReactNode, type Ref } from "react";
import {
  Button as AriaButton,
  ButtonContext,
  FieldErrorContext,
  Header,
  Input,
  LabelContext,
  ListBox,
  ListBoxItem,
  ListBoxSection,
  Popover,
  Select as AriaSelect,
  SelectStateContext,
  SelectValue,
  useSlottedContext,
  type ButtonProps,
  type ListBoxItemProps,
  type SelectProps as AriaSelectProps,
} from "react-aria-components";
import { FieldLayout } from "../Field/FieldParts.js";
import { IconCheck, IconChevronDown } from "@parfait-ui/icons";
import type { FieldText, Option, OptionGroup } from "../options.js";
import { join, popupGap, readOnly, useOpen, usePopup, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface SelectProps
  extends
    Omit<
      AriaSelectProps<object>,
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
  /** The parts of `Select`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** Shown until something is picked. @default "Choose one" */
  placeholder?: string;
  /** The picked option's `value`, when you control it yourself. Use with `onChange`. null is none. */
  value?: string | null;
  /** The option picked at the start. */
  defaultValue?: string;
  /** Receives the option's `value`, not an event. */
  onChange?: (value: string) => void;
  /** Shows the value without letting anyone change it. They can still reach it, and a form still sends it. */
  isReadOnly?: boolean;
  /** Your own check failed. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

/** Set while a `Select` or `MultiSelect` is read-only, with the names it has besides its label. */
export const ReadOnlySelect = createContext<{ "aria-label"?: string; "aria-labelledby"?: string } | null>(null);

/**
 * Pick one option from a list that opens.
 *
 * For two to five short options, `RadioGroup` is quicker to use.
 */
export function SelectRoot({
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
}: SelectProps) {
  const open = useOpen({ ...props, isReadOnly });
  return (
    <ReadOnlySelect value={isReadOnly ? props : null}>
      <AriaSelect
        data-slot="select"
        {...props}
        {...readOnly({ isReadOnly, isRequired: props.isRequired })}
        {...open}
        isInvalid={isInvalid || undefined}
        onChange={(value) => value !== null && onChange?.(String(value))}
        className={withClass(field, className)}
      >
        {children ?? (
          <FieldLayout label={label} description={description} errorMessage={errorMessage}>
            <SelectInput placeholder={placeholder}>{renderOptions(options, SelectOption)}</SelectInput>
          </FieldLayout>
        )}
      </AriaSelect>
    </ReadOnlySelect>
  );
}

/** The parts for `options`. Each kind of list has its own `Part` for one. */
export const renderOptions = (options: (Option | OptionGroup)[] = [], Part: (props: SelectOptionProps) => ReactNode): ReactNode =>
  options.map((option) =>
    "options" in option ? (
      <SelectGroup key={option.title} title={option.title}>
        {renderOptions(option.options, Part)}
      </SelectGroup>
    ) : (
      <Part key={option.value} value={option.value} isDisabled={option.isDisabled}>
        {option.label}
      </Part>
    ),
  );

export interface SelectInputProps extends TestId {
  /** Shown until something is picked. @default "Choose one" */
  placeholder?: string;
  /** The `Select.Option`s. */
  children: ReactNode;
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/**
 * What is picked, as text. React Aria has no read-only select, and a button that does nothing says nothing either:
 * this is a read-only input, so screen readers say it, and people can copy it.
 */
export function PickedText({ slot, className, "data-testid": testId }: { slot: string; className?: string } & TestId) {
  const names = useContext(ReadOnlySelect);
  const state = useContext(SelectStateContext);
  const label = useSlottedContext(LabelContext);
  // What the button would get. With its ref, pressing the label comes here too.
  const trigger = useSlottedContext(ButtonContext) as (ButtonProps & { ref?: Ref<HTMLButtonElement> }) | null | undefined;
  const error = useContext(FieldErrorContext);
  return (
    <Input
      ref={trigger?.ref as Ref<HTMLInputElement> | undefined}
      data-slot={slot}
      data-testid={testId}
      readOnly
      autoFocus={trigger?.autoFocus}
      disabled={trigger?.isDisabled}
      aria-invalid={error?.isInvalid || undefined}
      value={state?.selectedItems.map((item) => item.textValue).join(", ") ?? ""}
      aria-label={names?.["aria-label"]}
      aria-labelledby={names?.["aria-labelledby"] ?? (names?.["aria-label"] ? undefined : label?.id)}
      aria-describedby={trigger?.["aria-describedby"]}
      className={join(fieldInput, className)}
    />
  );
}

/** The box you press, and the list of options it opens. Put every `Select.Option` inside. */
export function SelectInput({ placeholder = "Choose one", children, className, "data-testid": testId }: SelectInputProps) {
  const { marker, overlay } = usePopup<HTMLElement>();
  const isReadOnly = !!useContext(ReadOnlySelect);
  return (
    <>
      {isReadOnly ? (
        <PickedText slot="select-input" data-testid={testId} className={className} />
      ) : (
        <AriaButton data-slot="select-input" data-testid={testId} className={join(`${fieldInput} ${selectTrigger}`, className)}>
          <SelectValue className={selectValue}>
            {/* The plain words, without the option's check mark. */}
            {({ isPlaceholder, selectedText }) => (isPlaceholder ? placeholder : selectedText)}
          </SelectValue>
          <IconChevronDown className={selectChevron} />
        </AriaButton>
      )}
      <span ref={marker} hidden />
      <Popover ref={overlay} data-slot="select-popup" className={popup} offset={popupGap}>
        <ListBox className={popupList}>{children}</ListBox>
      </Popover>
    </>
  );
}

export interface SelectOptionProps extends Omit<ListBoxItemProps, "id" | "value" | "children" | "href" | "target" | "onAction" | "onPress">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** What the form sends, and what `onChange` receives. */
  value: string;
  /** Its text on its own. Needed when the children are more than plain text. */
  textValue?: string;
  children: ReactNode;
}

/** One option. Its children are its text. */
export function SelectOption({ value, children, textValue, className, ...props }: SelectOptionProps) {
  return (
    <ListBoxItem
      data-slot="select-option"
      {...props}
      id={value}
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      className={withClass(popupItem(), className)}
    >
      <span className={popupItemText}>{children}</span>
      <IconCheck className={popupItemCheck} />
    </ListBoxItem>
  );
}

export interface SelectGroupProps extends TestId {
  /** Its name, shown above its options. */
  title: string;
  /** The options that belong together. */
  children: ReactNode;
}

/** Options that belong together, under a name. */
export function SelectGroup({ title, children, "data-testid": testId }: SelectGroupProps) {
  return (
    <ListBoxSection data-slot="select-group" data-testid={testId} className={popupGroup}>
      <Header className={popupHeader}>{title}</Header>
      {children}
    </ListBoxSection>
  );
}
