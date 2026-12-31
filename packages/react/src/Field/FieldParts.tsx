"use client";

import { field, fieldAddon, fieldBare, fieldDescription, fieldError, fieldGroup, fieldInput, fieldLabel, fieldTextArea } from "@parfait-ui/styles";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { flushSync } from "react-dom";
import {
  FieldError as AriaFieldError,
  Group,
  Input as AriaInput,
  Label,
  Text,
  TextArea as AriaTextArea,
  TextField,
  type FieldErrorProps as AriaFieldErrorProps,
  type InputProps as AriaInputProps,
  type LabelProps,
  type TextAreaProps as AriaTextAreaProps,
  type TextFieldProps,
  type TextProps,
} from "react-aria-components";
import type { FieldText } from "../options.js";
import { join, readOnly, type TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface FieldProps extends Omit<TextFieldProps, "children">, FieldText, TestId {
  ref?: Ref<HTMLDivElement>;
  /** An example of what to type, shown while it is empty. Never the only label. */
  placeholder?: string;
  /** Inside the box, before the text: an icon, or a few letters such as "https://". */
  start?: ReactNode;
  /** Inside the box, after the text: a unit, a `Kbd`, a `Spinner`, or a small `ghost` `Button`. */
  end?: ReactNode;
  /** A box for several lines of text. */
  isMultiline?: boolean;
  /** With `isMultiline`: how many lines show before it scrolls. The person can drag it taller. @default 3 */
  rows?: number;
  /** The parts of `Field`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;

  /**
   * Your own check failed. Blocks submitting while true. When false, the browser's checks,
   * such as `isRequired`, still apply.
   */
  isInvalid?: boolean;
  /**
   * A message from the server after a failed submit, shown under the field. Moves focus to
   * the field, hides when the person edits it, and doesn't block another try. Clear it when you submit.
   */
  serverError?: string;
  /** Your own check, run on submit. Return a message if the value is wrong, otherwise null. */
  validate?: (value: string) => string | null | undefined;
}

const ServerError = createContext<string | undefined>(undefined);

/**
 * An invalid field stops the browser from submitting, which would make a server error permanent.
 * So it is hidden just before each new submit, when the browser is about to check the form again.
 */
function useServerError(message: string | undefined) {
  const [field, setField] = useState<HTMLDivElement | null>(null);
  const [hidden, setHidden] = useState(false);
  const [previous, setPrevious] = useState(message);
  if (message !== previous) {
    setPrevious(message);
    setHidden(false);
  }
  useEffect(() => {
    const form = message && field?.closest("form");
    if (!form) return;
    // Pressing Enter also clicks the submit button.
    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element).closest?.<HTMLButtonElement>("button, input");
      if (button?.type === "submit" && button.form === form) flushSync(() => setHidden(true));
    };
    // If the app keeps the same message, show it again.
    const onSubmit = () => setHidden(false);
    document.addEventListener("click", onClick, true);
    form.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick, true);
      form.removeEventListener("submit", onSubmit);
    };
  }, [field, message]);
  // So the message is noticed, and read out by screen readers. Not on first render.
  const announced = useRef(message);
  useEffect(() => {
    if (message && message !== announced.current) field?.querySelector<HTMLElement>("input, textarea")?.focus();
    announced.current = message;
  }, [field, message]);
  return { visible: hidden ? undefined : message || undefined, hide: () => setHidden(true), setField };
}

/**
 * A labelled text input. Connects its label, input, description and error for screen readers.
 *
 * `onChange` receives the text itself, not an event.
 */
export function FieldRoot({
  className,
  ref,
  isInvalid,
  serverError,
  onChange,
  label,
  description,
  errorMessage,
  placeholder: example,
  start,
  end,
  isMultiline,
  rows,
  children,
  ...props
}: FieldProps) {
  const placeholder = props.isReadOnly ? undefined : example;
  const server = useServerError(serverError);
  const { setField } = server;
  const mergedRef = useCallback(
    (element: HTMLDivElement | null) => {
      setField(element);
      if (typeof ref === "function") return ref(element);
      if (ref) ref.current = element;
    },
    [ref, setField],
  );
  return (
    <ServerError value={server.visible}>
      <TextField
        data-slot="field"
        {...props}
        {...readOnly(props)}
        // Browsers let people change a read-only color, so it shows as text.
        type={props.isReadOnly && props.type === "color" ? "text" : props.type}
        ref={mergedRef}
        // React Aria reads `false` as "valid, whatever the browser says", which would silently
        // turn off `isRequired` and the rest for anyone passing a condition.
        isInvalid={isInvalid || !!server.visible || undefined}
        onChange={(value) => {
          server.hide();
          onChange?.(value);
        }}
        className={withClass(field, className)}
      >
        {children ?? (
          <FieldLayout label={label} description={description} errorMessage={errorMessage}>
            {isMultiline ? <FieldTextArea placeholder={placeholder} rows={rows} /> : <FieldInput placeholder={placeholder} start={start} end={end} />}
          </FieldLayout>
        )}
      </TextField>
    </ServerError>
  );
}

/** The usual order of an input's parts. Its children are the box itself. */
export function FieldLayout({
  label,
  description,
  errorMessage,
  children,
  error: Message = FieldError,
}: FieldText & { children: ReactNode; error?: typeof FieldError }) {
  return (
    <>
      {label && <FieldLabel>{label}</FieldLabel>}
      {children}
      {description && <FieldDescription>{description}</FieldDescription>}
      <Message>{errorMessage}</Message>
    </>
  );
}

export interface FieldLabelProps extends LabelProps, TestId {}

/** The field's name. Required fields get a star automatically. */
export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return <Label data-slot="field-label" {...props} className={join(fieldLabel, className)} />;
}

/** Belongs on `Field` (or, for children, nowhere), so the label, error and screen readers all see it. */
type FieldState = "children" | "value" | "defaultValue" | "onChange" | "name" | "type" | "required" | "disabled" | "readOnly";

export interface FieldInputProps extends Omit<AriaInputProps, FieldState>, TestId {
  ref?: Ref<HTMLInputElement>;
  /** Inside the box, before the text: an icon, or a few letters such as "https://". */
  start?: ReactNode;
  /** Inside the box, after the text: a unit, a `Kbd`, a `Spinner`, or a small `ghost` `Button`. */
  end?: ReactNode;
}

/** The text box. Takes `placeholder`; state such as `value` belongs on `Field`. */
export function FieldInput({ start, end, className, ...props }: FieldInputProps) {
  if (start || end)
    return (
      <Group data-slot="field-input" className={`${fieldInput} ${fieldGroup}`}>
        {start && <div className={fieldAddon}>{start}</div>}
        <AriaInput {...props} className={withClass(fieldBare, className)} />
        {end && <div className={fieldAddon}>{end}</div>}
      </Group>
    );
  return <AriaInput data-slot="field-input" {...props} className={withClass(fieldInput, className)} />;
}

export interface FieldTextAreaProps extends Omit<AriaTextAreaProps, FieldState | "cols">, TestId {
  ref?: Ref<HTMLTextAreaElement>;
  /** How many lines show before it scrolls. The person can drag it taller. @default 3 */
  rows?: number;
}

/** A text box for several lines. Use it in place of `Field.Input`. */
export function FieldTextArea({ className, rows = 3, ...props }: FieldTextAreaProps) {
  return <AriaTextArea data-slot="field-text-area" {...props} rows={rows} className={withClass(`${fieldInput} ${fieldTextArea}`, className)} />;
}

export interface FieldDescriptionProps extends Omit<TextProps, "slot">, TestId {}

/** Help text, read out after the label. */
export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return <Text data-slot="field-description" {...props} slot="description" className={join(fieldDescription, className)} />;
}

export interface FieldErrorProps extends AriaFieldErrorProps, TestId {}

/**
 * Shown only while the value is invalid. Leave it empty to show the right message by itself: the
 * browser's, such as for `isRequired`, or on a `Field` also `serverError` or the one from `validate`.
 * Children replace all of them, except `serverError`.
 */
export function FieldError({ className, children, ...props }: FieldErrorProps) {
  const serverError = useContext(ServerError);
  return (
    <AriaFieldError data-slot="field-error" {...props} className={withClass(fieldError, className)}>
      {/* The server knows more than the message written beforehand. */}
      {serverError ?? children}
    </AriaFieldError>
  );
}
