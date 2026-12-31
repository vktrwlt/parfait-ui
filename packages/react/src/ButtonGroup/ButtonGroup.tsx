"use client";

import { buttonGroup } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { Group } from "react-aria-components";
import { join, type TestId } from "../shared.js";

export interface ButtonGroupProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** Names the group for screen readers. */
  "aria-label": string;
  /** `Button`s of the same `appearance` and `size`. One can open a `Menu`. */
  children: ReactNode;
  className?: string;
}

/** Buttons joined into one, such as "Save" and a menu of other ways to save. For buttons that stay pressed, use `ToggleGroup`. */
export function ButtonGroup({ className, ...props }: ButtonGroupProps) {
  return <Group data-slot="button-group" {...props} className={join(buttonGroup, className)} />;
}
