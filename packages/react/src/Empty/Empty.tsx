import { empty, emptyActions, emptyIcon, emptyText, emptyTitle } from "@parfait-ui/styles";
import type { ReactNode, Ref } from "react";
import { join, type TestId } from "../shared.js";

export interface EmptyProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** What isn't there, such as "No projects yet". */
  title: ReactNode;
  /** Its level in the page's outline. @default 3 */
  headingLevel?: 2 | 3 | 4;
  /** Decorative, above the title. */
  icon?: ReactNode;
  /** Why it is empty, or what will show here. */
  children?: ReactNode;
  /** What to do about it. One `primary` button at most. */
  actions?: ReactNode;
  className?: string;
}

/** Takes the place of a list or page with nothing in it. For something that went wrong, use `Alert`. */
export function Empty({ title, headingLevel = 3, icon, children, actions, className, ref, "data-testid": testId }: EmptyProps) {
  const Title = `h${headingLevel}` as const;
  return (
    <div ref={ref} data-slot="empty" data-testid={testId} className={join(empty, className)}>
      {icon && (
        <div aria-hidden className={emptyIcon}>
          {icon}
        </div>
      )}
      <Title className={emptyTitle}>{title}</Title>
      {children && <div className={emptyText}>{children}</div>}
      {actions && <div className={emptyActions}>{actions}</div>}
    </div>
  );
}
