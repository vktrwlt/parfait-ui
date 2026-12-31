"use client";

import { dialog, dialogOverlay, drawer, drawerOverlay, drawerPanel, type DrawerVariants } from "@parfait-ui/styles";
import { Dialog as AriaDialog, Modal, ModalOverlay } from "react-aria-components";
import { dialogContents, withTrigger, type DialogProps } from "../Dialog/DialogParts.js";
import { join, useCopiedTheme } from "../shared.js";

export interface DrawerProps extends Omit<DialogProps, "size" | "role"> {
  /** The edge it slides in from. "bottom" suits phones. @default "end" */
  placement?: DrawerVariants["placement"];
}

/**
 * A panel from the edge of the screen, for details or a form while the page stays in sight.
 *
 * Works like `Dialog`. For a question that must be answered, use `Dialog`.
 */
export function DrawerRoot({
  placement,
  isOpen,
  defaultOpen,
  onOpenChange,
  isKeyboardDismissDisabled,
  isDismissable = true,
  className,
  trigger,
  title,
  actions,
  onSubmit,
  children,
  ...props
}: DrawerProps) {
  const { marker, overlay } = useCopiedTheme<HTMLDivElement>();
  return withTrigger(trigger, { isOpen, defaultOpen, onOpenChange }, (state) => (
    <>
      <span ref={marker} hidden />
      <ModalOverlay
        ref={overlay}
        data-slot="drawer-overlay"
        className={`${dialogOverlay} ${drawerOverlay({ placement })}`}
        {...state}
        isDismissable={isDismissable}
        isKeyboardDismissDisabled={isKeyboardDismissDisabled}
      >
        <Modal data-slot="drawer-panel" className={drawerPanel({ placement })}>
          <AriaDialog data-slot="drawer" {...props} className={join(`${dialog} ${drawer}`, className)}>
            {dialogContents({ title, actions, onSubmit, children })}
          </AriaDialog>
        </Modal>
      </ModalOverlay>
    </>
  ));
}
