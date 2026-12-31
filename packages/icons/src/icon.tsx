import type { ComponentType, SVGProps } from "react";

/** The tokens, with a size for an app that shows an icon without our styles. */
const sizes = {
  sm: "var(--parfait-size-icon, 1rem)",
  md: "var(--parfait-size-icon-lg, 1.25rem)",
  lg: "var(--parfait-size-icon-xl, 1.5rem)",
  xl: "var(--parfait-size-icon-xxl, 2rem)",
};
export type IconSize = keyof typeof sizes;

/** How thick the lines are on Lucide's grid of 24: about 1.5px at the first three sizes, and 2px at the largest. A set without lines leaves it out. */
const lines: Record<IconSize, number> = { sm: 2.25, md: 1.8, lg: 1.5, xl: 1.5 };

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children" | "fill" | "height" | "ref" | "stroke" | "viewBox" | "width"> {
  /** `sm` is beside text, `md` is for a message, `lg` and `xl` stand alone. They follow the density. Without it, the icon is as tall as the text around it. */
  size?: IconSize;
}

/** An icon of any set: a component that takes what an `<svg>` does. */
type Drawing = ComponentType<SVGProps<SVGSVGElement>>;

/** Hidden from screen readers until it has a name of its own. */
const shared = ({ size, style, ...props }: IconProps): SVGProps<SVGSVGElement> => ({
  width: "1em",
  height: "1em",
  strokeWidth: lines[size ?? "sm"],
  ...(props["aria-label"] || props["aria-labelledby"] ? { role: "img" } : { "aria-hidden": true }),
  ...props,
  style: size ? { flex: "none", width: sizes[size], height: sizes[size], ...style } : style,
});

/** Our sizes and our silence for screen readers, around an icon of the set. */
export const icon = (Drawing: Drawing) => (props: IconProps) => <Drawing {...shared(props)} />;
