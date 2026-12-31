"use client";

import { choice, switchTrack } from "@parfait-ui/styles";
import type { Ref } from "react";
import { Switch as AriaSwitch, composeRenderProps, type SwitchProps as AriaSwitchProps } from "react-aria-components";
import type { TestId } from "../shared.js";
import { withClass } from "../withClass.js";

export interface SwitchProps extends AriaSwitchProps, TestId {
  ref?: Ref<HTMLLabelElement>;
  /** Whether it is on, when you control it yourself. Use with `onChange`. */
  isSelected?: boolean;
  /** On at the start. */
  defaultSelected?: boolean;
  /** Receives true or false, not an event. */
  onChange?: (isSelected: boolean) => void;
}

/** Turns a setting on or off right away. Its children are its label. In a form with a submit button, use `Checkbox`. */
export function Switch({ className, children, ...props }: SwitchProps) {
  return (
    <AriaSwitch data-slot="switch" {...props} data-readonly={props.isReadOnly || undefined} className={withClass(choice, className)}>
      {composeRenderProps(children, (label) => (
        <>
          <span className={switchTrack} />
          {label && <span>{label}</span>}
        </>
      ))}
    </AriaSwitch>
  );
}
