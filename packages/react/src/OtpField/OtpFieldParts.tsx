"use client";

import { otp, otpBox, otpInput } from "@parfait-ui/styles";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Group, Input } from "react-aria-components";
import { FieldLayout, FieldRoot, type FieldProps } from "../Field/FieldParts.js";
import { join, type TestId } from "../shared.js";

const Code = createContext({ value: "", length: 6 });

export interface OtpFieldProps extends Omit<
  FieldProps,
  | "type"
  | "maxLength"
  | "minLength"
  | "pattern"
  | "inputMode"
  | "autoComplete"
  | "validate"
  | "placeholder"
  | "start"
  | "end"
  | "isMultiline"
  | "rows"
  | "children"
> {
  /** The parts of `OtpField`, placed by hand. Only for what the other props can't do. */
  children?: ReactNode;
  /** How many characters. @default 6 */
  length?: number;
  /** The code has letters too. */
  allowsLetters?: boolean;
  /** What is typed, when you control it yourself. Use with `onChange`. */
  value?: string;
  defaultValue?: string;
  /** Receives the text so far, not an event. */
  onChange?: (value: string) => void;
  /** Receives the code once the last character is in. Use it to send the form by itself. */
  onComplete?: (value: string) => void;
}

/** A code from a text message, email or app. Phones offer to fill it in. */
export function OtpFieldRoot({
  length = 6,
  allowsLetters,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  label,
  description,
  errorMessage,
  children,
  ...props
}: OtpFieldProps) {
  const [own, setOwn] = useState(defaultValue);
  const text = value ?? own;
  return (
    <Code value={{ value: text, length }}>
      <FieldRoot
        data-slot="otp-field"
        {...props}
        value={text}
        inputMode={allowsLetters ? "text" : "numeric"}
        autoComplete="one-time-code"
        validate={(code) => (code && code.length < length ? `Enter all ${length} ${allowsLetters ? "characters" : "digits"}.` : null)}
        onChange={(typed) => {
          // Codes are often pasted with a space or a dash in the middle. A `maxLength` would cut those short.
          const next = typed.replace(allowsLetters ? /[^\p{L}\d]/gu : /\D/g, "").slice(0, length);
          setOwn(next);
          onChange?.(next);
          if (next.length === length && next !== text) onComplete?.(next);
        }}
      >
        {children ?? (
          <FieldLayout label={label} description={description} errorMessage={errorMessage}>
            <OtpFieldInput />
          </FieldLayout>
        )}
      </FieldRoot>
    </Code>
  );
}

export interface OtpFieldInputProps extends TestId {
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** The boxes, one for each character. */
export function OtpFieldInput({ className, "data-testid": testId }: OtpFieldInputProps) {
  const { value, length } = useContext(Code);
  return (
    <Group data-slot="otp-field-input" data-testid={testId} className={join(otp, className)}>
      {Array.from({ length }, (_, i) => (
        <span key={i} aria-hidden data-active={i === Math.min(value.length, length - 1) || undefined} className={otpBox}>
          {value[i]}
        </span>
      ))}
      <Input className={otpInput} />
    </Group>
  );
}
