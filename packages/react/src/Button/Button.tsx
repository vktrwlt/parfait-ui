"use client";

import { button, buttonArrow, buttonLabel, buttonSpinner, type ButtonVariants } from "@parfait-ui/styles";
import { Button as AriaButton, ProgressBar, composeRenderProps, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { Children, createContext, isValidElement, useContext, type ReactNode, type Ref } from "react";
import { groupText } from "../groupText.js";
import { IconChevronDown } from "@parfait-ui/icons";
import { withClass } from "../withClass.js";
import type { TestId } from "../shared.js";
import { ShowsLetters, useNameWithLetters } from "../shownLetters.js";

export interface ButtonProps extends AriaButtonProps, TestId {
  ref?: Ref<HTMLButtonElement>;
  /**
   * `primary` for the main action, `secondary` and `ghost` for the rest. `danger` for
   * anything that deletes or removes, including on each row of a list. @default "primary"
   */
  appearance?: ButtonVariants["appearance"];
  /** @default "md" */
  size?: ButtonVariants["size"];
  /** Set to "close" inside a `Dialog` to make the button close it. */
  slot?: string | null;
  /** What screen readers hear while `isPending` is set. @default "Loading" */
  pendingLabel?: string;
}

/** One element and a name for screen readers: an icon-only button, which is drawn square. */
export function isIcon(content: unknown, label: string | undefined) {
  if (!label || typeof content === "function") return false;
  const children = Children.toArray(content as ReactNode);
  return children.length === 1 && isValidElement(children[0]);
}

/** Whether a button opens a menu. `Menu` says so: React Aria tells a button only that something opens, which can be a dialog. */
export const OpensMenu = createContext(false);

/** Whether it says something in words. An icon or "…" already says that there is more. */
const hasWords = (content: ReactNode, label: string | undefined) =>
  !isIcon(content, label) && Children.toArray(content).some((child) => isValidElement(child) || /[\p{L}\p{N}]/u.test(String(child)));

/**
 * Triggers an action. Use `onPress`, not `onClick`.
 *
 * An icon-only button needs an `aria-label`.
 */
export function Button({ appearance, size, pendingLabel = "Loading", className, children, ...props }: ButtonProps) {
  const label = props["aria-label"];
  const { show, name } = useNameWithLetters(label);
  const opensMenu = useContext(OpensMenu);
  // Without content, the arrow is all it shows: the second half of a split button.
  const isArrow = opensMenu && children == null;
  return (
    <AriaButton
      data-slot="button"
      data-appearance={appearance ?? "primary"}
      {...props}
      aria-label={name}
      className={withClass(button({ appearance, size, isIconOnly: isArrow || isIcon(children, label) || undefined }), className)}
    >
      {composeRenderProps(children, (content, { isPending }) => (
        <>
          <span data-slot="button-label" className={buttonLabel}>
            <ShowsLetters value={show}>{groupText(content)}</ShowsLetters>
            {opensMenu && (isArrow || hasWords(content, label)) && <IconChevronDown className={buttonArrow} />}
          </span>
          {isPending && <ProgressBar isIndeterminate aria-label={pendingLabel} data-slot="button-spinner" className={buttonSpinner} />}
        </>
      ))}
    </AriaButton>
  );
}
