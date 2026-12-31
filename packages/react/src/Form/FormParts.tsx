"use client";

import { form, formActions } from "@parfait-ui/styles";
import type { FormEvent, ReactNode, Ref } from "react";
import { Form as AriaForm, type FormProps as AriaFormProps } from "react-aria-components";
import { join, type HtmlProps, type TestId } from "../shared.js";

export interface FormProps extends Omit<AriaFormProps, "className" | "style" | "validationBehavior" | "validationErrors" | "render">, TestId {
  ref?: Ref<HTMLFormElement>;
  /** The buttons that finish it, set apart from the fields. The most important one goes first. */
  actions?: ReactNode;
  /** Fields, and `Fieldset`s for sections. Fields side by side go in a `Grid` with `gap="fields"`. */
  children?: ReactNode;
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** React also passes on the events of a form in a dialog opened from this one, which is elsewhere on the page. */
const onlyOwn = (run: ((event: FormEvent<HTMLFormElement>) => void) | undefined) =>
  run &&
  ((event: FormEvent<HTMLFormElement>) => {
    if (event.target === event.currentTarget) run(event);
  });

/** A form, with the right space between its fields, sections and buttons. `onSubmit` runs once every field is valid. In a dialog, use the dialog's own `onSubmit`. */
export function FormRoot({ className, actions, onSubmit, onReset, children, ...props }: FormProps) {
  return (
    <AriaForm data-slot="form" {...props} onSubmit={onlyOwn(onSubmit)} onReset={onlyOwn(onReset)} className={join(form, className)}>
      {children}
      {actions && <FormActions>{actions}</FormActions>}
    </AriaForm>
  );
}

export interface FormActionsProps extends HtmlProps<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
}

/** The buttons that finish the form, set apart from the fields. The most important one goes first. */
export function FormActions({ className, ...props }: FormActionsProps) {
  return <div data-slot="form-actions" {...props} className={join(formActions, className)} />;
}
