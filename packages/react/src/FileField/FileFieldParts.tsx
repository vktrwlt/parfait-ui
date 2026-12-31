"use client";

import { field, fieldFile, fieldInput } from "@parfait-ui/styles";
import { createContext, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode, type Ref } from "react";
import { FieldErrorContext, Input, LabelContext, Provider, TextContext } from "react-aria-components";
import { FieldLayout } from "../Field/FieldParts.js";
import type { FieldText } from "../options.js";
import { join, type HtmlProps, type TestId } from "../shared.js";

export interface FileFieldProps extends Omit<HtmlProps<HTMLDivElement>, "onChange" | "children">, FieldText {
  ref?: Ref<HTMLDivElement>;
  /** The parts of `FileField`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** What the form sends the files as. */
  name?: string;
  /** The kinds of file allowed, such as `["image/*", ".pdf"]`. The person can get around it, so check on the server too. */
  accept?: string[];
  /** Allow more than one file. */
  allowsMultiple?: boolean;
  /** Receives the picked files, not an event. */
  onChange?: (files: File[]) => void;
  isRequired?: boolean;
  isDisabled?: boolean;
  /** Shows the names of the files without letting anyone change them. A form still sends what was picked. */
  isReadOnly?: boolean;
  /** With `isReadOnly`: the names of files sent earlier. Without it, those just picked show. */
  fileNames?: string[];
  /** Your own check failed, such as a file that is too big. When false, `isRequired` still applies. */
  isInvalid?: boolean;
}

interface FileState extends Pick<
  FileFieldProps,
  "name" | "accept" | "allowsMultiple" | "onChange" | "isRequired" | "isDisabled" | "isReadOnly" | "fileNames" | "aria-label"
> {
  id: string;
  isInvalid: boolean;
  setMessage: (message: string) => void;
}
const FileContext = createContext<FileState | null>(null);

/** Pick files, or drop them on it. */
export function FileFieldRoot({
  name,
  accept,
  allowsMultiple,
  onChange,
  isRequired: mustPick,
  isDisabled,
  isReadOnly,
  fileNames,
  isInvalid = false,
  label,
  description,
  errorMessage,
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: FileFieldProps) {
  const id = useId();
  const isRequired = mustPick && !isReadOnly;
  // The browser's own message, after a submit it stopped.
  const [message, setMessage] = useState("");
  const invalid = isInvalid || !!message;
  const state = useMemo(
    () => ({
      id,
      "aria-label": ariaLabel,
      name,
      accept,
      allowsMultiple,
      onChange,
      isRequired,
      isDisabled,
      isReadOnly,
      fileNames,
      isInvalid: invalid,
      setMessage,
    }),
    [id, ariaLabel, name, accept, allowsMultiple, onChange, isRequired, isDisabled, isReadOnly, fileNames, invalid],
  );
  return (
    <div
      data-slot="file-field"
      data-required={isRequired || undefined}
      data-disabled={isDisabled || undefined}
      data-readonly={isReadOnly || undefined}
      {...props}
      className={join(field, className)}
    >
      <Provider
        values={[
          [LabelContext, { htmlFor: id }],
          [TextContext, { slots: { description: { id: `${id}-description` }, errorMessage: { id: `${id}-error` } } }],
          [FieldErrorContext, { isInvalid: invalid, validationErrors: message ? [message] : [], validationDetails: {} as ValidityState }],
        ]}
      >
        <FileContext value={state}>
          {children ?? (
            <FieldLayout label={label} description={description} errorMessage={errorMessage}>
              <FileFieldInput />
            </FieldLayout>
          )}
        </FileContext>
      </Provider>
    </div>
  );
}

export interface FileFieldInputProps extends TestId {
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** The button that opens the file window, and the names of the picked files. */
export function FileFieldInput({ className, "data-testid": testId }: FileFieldInputProps) {
  const state = useContext(FileContext);
  if (!state) throw new Error("FileField.Input must be inside a FileField");
  const { id, name, accept, allowsMultiple, onChange, isRequired, isDisabled, isReadOnly, fileNames, isInvalid, setMessage } = state;
  const [picked, setPicked] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    // Not every reset comes from inside the form, so listen to the form itself.
    const form = input.current?.form;
    const onReset = () => {
      setMessage("");
      setPicked([]);
    };
    form?.addEventListener("reset", onReset);
    return () => form?.removeEventListener("reset", onReset);
  }, [setMessage]);
  return (
    <>
      {isReadOnly && (
        <Input
          data-slot="file-field-names"
          data-testid={testId}
          id={id}
          readOnly
          disabled={isDisabled}
          value={(fileNames ?? picked).join(", ")}
          aria-label={state["aria-label"]}
          aria-invalid={isInvalid || undefined}
          aria-describedby={`${id}-description ${id}-error`}
          className={join(fieldInput, className)}
        />
      )}
      {/* Stays, so a form sends what was picked. */}
      <input
        ref={input}
        hidden={isReadOnly}
        type="file"
        data-slot="file-field-input"
        data-testid={isReadOnly ? undefined : testId}
        id={isReadOnly ? undefined : id}
        aria-label={state["aria-label"]}
        name={name}
        accept={accept?.join(",")}
        multiple={allowsMultiple}
        required={isRequired}
        disabled={isDisabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={`${id}-description ${id}-error`}
        data-invalid={isInvalid || undefined}
        data-disabled={isDisabled || undefined}
        onChange={(event) => {
          const files = [...(event.target.files ?? [])];
          setMessage("");
          setPicked(files.map((file) => file.name));
          onChange?.(files);
        }}
        onInvalid={(event) => {
          // Shows our message in place of the browser's bubble, and still moves to the first problem.
          event.preventDefault();
          setMessage(event.currentTarget.validationMessage);
          if (event.currentTarget.form?.querySelector(":invalid:not(fieldset)") === event.currentTarget) event.currentTarget.focus();
        }}
        className={join(`${fieldInput} ${fieldFile}`, className)}
      />
    </>
  );
}
