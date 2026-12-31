"use client";

import { dialog, dialogBody, dialogFooter, dialogOverlay, dialogPanel, dialogTitle, type DialogVariants } from "@parfait-ui/styles";
import { useImperativeHandle, type FormEventHandler, type ReactElement, type ReactNode, type Ref } from "react";
import {
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Heading,
  Modal,
  ModalOverlay,
  type DialogProps as AriaDialogProps,
  type DialogTriggerProps as AriaDialogTriggerProps,
  type HeadingProps,
  type ModalOverlayProps,
} from "react-aria-components";
import { FormRoot } from "../Form/FormParts.js";
import { join, useCopiedTheme, type HtmlProps, type TestId } from "../shared.js";
import { useScrollStop } from "../useScrollStop.js";

export interface DialogProps
  extends Omit<AriaDialogProps, "children">, Pick<ModalOverlayProps, "isOpen" | "defaultOpen" | "onOpenChange" | "isKeyboardDismissDisabled">, TestId {
  /** The `Button` that opens it, right beside it on the page. Leave it out when you open it from your own state. */
  trigger?: ReactElement;
  /** What it asks or does, at the top. Names it for screen readers. */
  title?: ReactNode;
  /** The buttons at the bottom, with the main one last. One with `slot="close"` closes it. */
  actions?: ReactNode;
  /** Makes it a form, for a `Button` with `type="submit"` in `actions`. Runs once every field is valid. */
  onSubmit?: FormEventHandler<HTMLFormElement>;
  /** What is in it. Without a `title`: the parts of `Dialog`, placed by hand, only for what the other props can't do. */
  children?: AriaDialogProps["children"];
  /** Whether it is open, when you control it yourself. Use with `onOpenChange`. */
  isOpen?: boolean;
  /** Called with false when it wants to close. To keep it open, such as while sending, ignore it. */
  onOpenChange?: (isOpen: boolean) => void;
  /** @default "md" */
  size?: DialogVariants["size"];
  /** Close when clicking outside. @default true, or false when `role` is "alertdialog" */
  isDismissable?: boolean;
}

/**
 * A window over the page that holds focus until it closes.
 *
 * Opens from its `trigger`, or from your own state with `isOpen` and `onOpenChange`.
 * Needs a `title`. A `Button` with `slot="close"` closes it.
 *
 * Focus returns to the button that opened it. If confirming removes that button, such as when
 * deleting a row, move focus to something nearby yourself.
 */
export function DialogRoot({
  size,
  isOpen,
  defaultOpen,
  onOpenChange,
  isKeyboardDismissDisabled,
  isDismissable,
  className,
  trigger,
  title,
  actions,
  onSubmit,
  children,
  ...props
}: DialogProps) {
  const { marker, overlay } = useCopiedTheme<HTMLDivElement>();
  return withTrigger(trigger, { isOpen, defaultOpen, onOpenChange }, (state) => (
    <>
      <span ref={marker} hidden />
      <ModalOverlay
        ref={overlay}
        data-slot="dialog-overlay"
        className={dialogOverlay}
        {...state}
        isDismissable={isDismissable ?? props.role !== "alertdialog"}
        isKeyboardDismissDisabled={isKeyboardDismissDisabled}
      >
        <Modal data-slot="dialog-panel" className={dialogPanel({ size })}>
          <AriaDialog data-slot="dialog" {...props} className={join(dialog, className)}>
            {dialogContents({ title, actions, onSubmit, children })}
          </AriaDialog>
        </Modal>
      </ModalOverlay>
    </>
  ));
}

type OpenState = Pick<DialogProps, "isOpen" | "defaultOpen" | "onOpenChange">;

/** With a trigger, that holds whether it is open. Without one, the window does. */
export const withTrigger = (trigger: ReactElement | undefined, state: OpenState, render: (state: OpenState) => ReactElement) =>
  trigger ? (
    <AriaDialogTrigger {...state}>
      {trigger}
      {render({})}
    </AriaDialogTrigger>
  ) : (
    render(state)
  );

/** The usual order of a dialog's parts. */
export function dialogContents({
  title,
  actions,
  onSubmit,
  children,
}: Pick<DialogProps, "title" | "actions" | "onSubmit" | "children">): DialogProps["children"] {
  if (title == null) return children;
  return (values) => {
    const content = typeof children === "function" ? children(values) : children;
    const rest = (
      <>
        {content != null && <DialogBody>{content}</DialogBody>}
        {actions && <DialogFooter>{actions}</DialogFooter>}
      </>
    );
    return (
      <>
        <DialogTitle>{title}</DialogTitle>
        {onSubmit ? <FormRoot onSubmit={onSubmit}>{rest}</FormRoot> : rest}
      </>
    );
  };
}

export interface DialogTriggerProps extends AriaDialogTriggerProps {
  /** Whether the dialog is open, when you control it yourself. Use with `onOpenChange`. */
  isOpen?: boolean;
  /** Called when the dialog wants to open or close. To keep it open, such as while sending, ignore it. */
  onOpenChange?: (isOpen: boolean) => void;
}

/** Wraps a `Button` and the `Dialog` it opens. */
export function DialogTrigger(props: DialogTriggerProps) {
  return <AriaDialogTrigger {...props} />;
}

export interface DialogTitleProps extends Omit<HeadingProps, "slot" | "color">, TestId {
  /** Heading level. @default 2 */
  level?: number;
}

/** Names the dialog for screen readers. */
export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return <Heading data-slot="dialog-title" level={2} {...props} slot="title" className={join(dialogTitle, className)} />;
}

export interface DialogBodyProps extends HtmlProps<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
}

/** The main content. Scrolls when it is too tall, also with the arrow keys. */
export function DialogBody({ className, ref, ...props }: DialogBodyProps) {
  const scroller = useScrollStop();
  useImperativeHandle(ref, () => scroller.current!);
  return <div ref={scroller} data-slot="dialog-body" {...props} className={join(dialogBody, className)} />;
}

export interface DialogFooterProps extends HtmlProps<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
}

/** Holds the buttons, with the main action last. */
export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div data-slot="dialog-footer" {...props} className={join(dialogFooter, className)} />;
}
