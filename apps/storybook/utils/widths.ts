import type { BoxProps } from "@parfait-ui/react";

type Width = BoxProps["maxWidth"] | "content";

/** How wide the examples of a group are, so they look as they would in an app and don't stretch over the whole page. */
const groups: Record<string, Width> = { Inputs: "sm" };

/** Those that need another width than their group. */
const components: Record<string, Width> = {
  // As wide as its months, with the card around it.
  Calendar: "content",
  Form: "md",
  Item: "sm",
  TagGroup: "sm",
  Meter: "sm",
  ProgressBar: "sm",
  Skeleton: "sm",
  ContextMenu: "sm",
  Command: "sm",
  Carousel: "lg",
  DataTable: "lg",
  Table: "lg",
  Image: "lg",
  Grid: "lg",
  Resizable: "lg",
  ScrollArea: "lg",
  CodeBlock: "lg",
  Heading: "lg",
  Popover: "lg",
  Provider: "lg",
};

/** From a story's title, such as "Inputs/Button". */
export function widthOf(title: string): Width {
  const [group, component] = title.split("/") as [string, string?];
  return components[component ?? ""] ?? groups[group] ?? "md";
}
