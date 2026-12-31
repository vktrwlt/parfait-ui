import { card } from "@parfait-ui/styles";
import { Box, type BoxProps } from "../Box/Box.js";
import { join } from "../shared.js";
import { alignDefault, type StackProps } from "../Stack/Stack.js";

export interface CardProps extends Omit<StackProps, "dividers"> {
  /** Space inside, on every side. Without it, 32px, and it follows the density. */
  padding?: StackProps["padding"];
  /** Space between children, by purpose or as a number, as on `Stack`. @default "content" */
  gap?: StackProps["gap"];
  /** @default "default" */
  bg?: StackProps["bg"];
  /** @default "default" */
  border?: StackProps["border"];
  /** @default "surface" */
  radius?: StackProps["radius"];
}

/** A `Stack` that starts out as a bordered surface, for one group of related content. For a title, put a `Heading` first. */
export function Card({ direction, align, className, ...props }: CardProps) {
  // Its look comes from `card`, not from default props, so a theme can change every card at once.
  const styles = { direction, align: align ?? (direction && alignDefault(direction)) };
  return <Box data-slot="card" {...(styles as BoxProps)} {...props} className={join(card, className)} />;
}
