import { skeleton, skeletonLines, type SkeletonVariants } from "@parfait-ui/styles";
import { join, type TestId } from "../shared.js";

export interface SkeletonProps extends TestId {
  /** What it stands in for: lines of text, a button or input, an `Avatar`, or a picture. @default "text" */
  shape?: SkeletonVariants["shape"];
  /** How many lines of text. @default 1 */
  lines?: number;
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/**
 * Holds the place of something that is loading, in the same layout, so the page doesn't jump.
 *
 * Screen readers skip it, so put `role="status"` and an `aria-label` that says what is loading on the section around it.
 */
export function Skeleton({ shape = "text", lines = 1, className, "data-testid": testId }: SkeletonProps) {
  if (shape === "text")
    return (
      <span data-slot="skeleton" data-testid={testId} aria-hidden className={join(skeletonLines, className)}>
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className={skeleton({ shape })} />
        ))}
      </span>
    );
  return <span data-slot="skeleton" data-testid={testId} aria-hidden className={join(skeleton({ shape }), className)} />;
}
