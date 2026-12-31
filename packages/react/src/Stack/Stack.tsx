import { divided, spaced } from "@parfait-ui/styles";
import { join } from "../shared.js";
import { Box, type BoxProps, type Gap, type Responsive } from "../Box/Box.js";

export interface StackProps extends Omit<BoxProps, "display"> {
  /** @default "column" */
  direction?: Responsive<"column" | "row">;
  /** Space between children, by purpose: "title" for a title and its text, "inline" for buttons side by side, "choices", "content", "fields" for a form, "section". For text: "heading", "paragraphs", "subsection". On marketing pages: "display", "chapter". These follow the density. A number doesn't: 4 is always 16px. @default "content" */
  gap?: Responsive<Gap>;
  /** Across the direction. Use "baseline" to line up text with a `Button`. @default "stretch", or "center" in a row */
  align?: Responsive<"start" | "center" | "end" | "stretch" | "baseline">;
  /** Along the direction. "between" pushes children to both ends. */
  justify?: Responsive<"start" | "center" | "end" | "between">;
  /** Lines between children, for a list in a column. Leave `gap` out. */
  dividers?: boolean;
  /** Let a row continue on the next line when it runs out of space. */
  wrap?: boolean;
}

/** Rows line up their middles, columns fill the width. */
export function alignDefault(direction: NonNullable<StackProps["direction"]>) {
  if (typeof direction === "string") return alignFor(direction);
  return Object.fromEntries(Object.entries(direction).map(([size, value]) => [size, alignFor(value)]));
}
const alignFor = (direction: "column" | "row" | undefined) => (direction === "row" ? "center" : "stretch");

/** Children in a column, or in a row with `direction="row"`, with even space between them. */
export function Stack({ direction = "column", gap, align, dividers, className, ...props }: StackProps) {
  const styles = { display: "flex", direction, gap, align: align ?? alignDefault(direction) };
  return <Box data-slot="stack" {...(styles as BoxProps)} {...props} className={join(dividers ? `${spaced} ${divided}` : spaced, className)} />;
}
