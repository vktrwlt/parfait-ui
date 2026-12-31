import { spaced } from "@parfait-ui/styles";
import { join } from "../shared.js";
import { Box, type BoxProps, type Gap, type Responsive } from "../Box/Box.js";

export interface GridProps extends Omit<BoxProps, "display"> {
  /** How many equal columns. Often fewer on small screens: `{ base: 1, md: 3 }`. @default 1 */
  columns?: Responsive<1 | 2 | 3 | 4 | 5 | 6>;
  /** Space between children, by purpose: "title" for a title and its text, "inline" for buttons side by side, "choices", "content", "fields" for a form, "section". These follow the density. A number doesn't: 4 is always 16px. @default "content" */
  gap?: Responsive<Gap>;
  /** Vertical position of children in their row. @default "stretch" */
  align?: Responsive<"start" | "center" | "end" | "stretch" | "baseline">;
}

/** Children in equal columns, wrapping to new rows. */
export function Grid({ columns = 1, gap, className, ...props }: GridProps) {
  const styles = { display: "grid", columns, gap };
  return <Box data-slot="grid" {...(styles as BoxProps)} {...props} className={join(spaced, className)} />;
}
