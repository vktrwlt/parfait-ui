"use client";

import { item, itemActions, itemContent, itemLink, itemMedia, itemText, itemTitle, type ItemVariants } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { Button, Link } from "react-aria-components";
import { join, type TestId } from "../shared.js";

export interface ItemProps extends TestId {
  ref?: Ref<HTMLElement>;
  /** "li" inside a `Stack as="ul"`. @default "div" */
  as?: "div" | "li";
  /** Its name. The link or button, when there is one. */
  title: ReactNode;
  /** More about it, under the title. */
  children?: ReactNode;
  /** Before the text: an icon, an `Avatar` or a small `Image`. */
  media?: ReactNode;
  /** After the text: `Button`s, a `Badge` or a `Switch`. They can be pressed on their own. */
  actions?: ReactNode;
  /** Makes the whole item a link. */
  href?: string;
  /** Makes the whole item a button. */
  onPress?: () => void;
  /** `outline` draws an edge, for one by itself. In a list, use `dividers` on the `Stack`. @default "plain" */
  appearance?: ItemVariants["appearance"];
  className?: string;
}

/** One thing in a list: a picture, a name, some detail and what to do with it. For columns that line up, use `Table`. */
export function Item({ as: Tag = "div", title, children, media, actions, href, onPress, appearance, className, ref, "data-testid": testId }: ItemProps) {
  const Element = Tag as "div";
  return (
    <Element
      ref={ref as Ref<HTMLDivElement>}
      data-slot="item"
      data-testid={testId}
      className={join(item({ appearance, isAction: !!(href || onPress) || undefined }), className)}
    >
      {media && <div className={itemMedia}>{media}</div>}
      <div className={itemContent}>
        <div className={itemTitle}>
          {href ? (
            <Link data-item-link href={href} className={itemLink}>
              {title}
            </Link>
          ) : onPress ? (
            <Button data-item-link onPress={onPress} className={itemLink}>
              {title}
            </Button>
          ) : (
            title
          )}
        </div>
        {children && <div className={itemText}>{children}</div>}
      </div>
      {actions && <div className={itemActions}>{actions}</div>}
    </Element>
  );
}
