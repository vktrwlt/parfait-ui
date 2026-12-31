"use client";

import { link } from "@parfait-ui/styles";
import type { Ref } from "react";
import { Link as AriaLink, type LinkProps as AriaLinkProps } from "react-aria-components";
import { withClass } from "../withClass.js";
import type { TestId } from "../shared.js";

export interface LinkProps extends AriaLinkProps, TestId {
  ref?: Ref<HTMLAnchorElement>;
  /** Where it goes. */
  href?: string;
  /** "_blank" opens a new tab. Say so in the text. */
  target?: string;
  isDisabled?: boolean;
}

/** Goes to another page or place. To do something instead, use `Button`. */
export function Link({ className, ...props }: LinkProps) {
  return <AriaLink data-slot="link" {...props} className={withClass(link, className)} />;
}
