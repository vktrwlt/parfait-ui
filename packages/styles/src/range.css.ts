import { keyframes, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { eases, layered, onGrid } from "./layered.js";

const { bg, border, fg } = vars;

/** Progress bars, meters and sliders: a label and a value over a track. */
export const bar = style(
  layered({ display: "flex", flexDirection: "column", gap: vars.gap.label, width: "100%", minWidth: 0, lineHeight: vars.lineHeight.text }),
);
export const barHeader = style(
  layered({
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: vars.gap.message,
    selectors: { "[data-disabled] > &": { opacity: vars.opacity.disabled } },
  }),
);
export const barValue = style(
  layered({ color: fg.muted, fontSize: vars.fontSize.label, lineHeight: onGrid(vars.lineHeight.text), fontVariantNumeric: "tabular-nums" }),
);
export const barTrack = style(
  layered({
    boxSizing: "content-box",
    position: "relative",
    overflow: "hidden",
    height: vars.size.track,
    // Windows high contrast mode drops backgrounds, but draws this.
    border: "1px solid transparent",
    borderRadius: vars.radius.round,
    backgroundColor: bg.neutralStrong,
  }),
);
const slide = keyframes({ from: { insetInlineStart: "-40%" }, to: { insetInlineStart: "100%" } });
export const barFill = recipe({
  base: layered({
    position: "absolute",
    insetBlock: 0,
    insetInlineStart: 0,
    borderRadius: vars.radius.round,
    backgroundColor: "currentColor",
    transition: eases("move", "width"),
    "@media": {
      "(prefers-reduced-motion: reduce)": { transition: "none" },
      "(forced-colors: active)": { backgroundColor: "Highlight" },
    },
  }),
  variants: {
    tone: {
      accent: layered({ color: bg.accent }),
      success: layered({ color: fg.success }),
      warning: layered({ color: fg.warning }),
      danger: layered({ color: fg.danger }),
    },
    isIndeterminate: {
      true: layered({
        width: "40%",
        animation: `${slide} 1400ms ease-in-out infinite`,
        "@media": { "(prefers-reduced-motion: reduce)": { animationDuration: "6s" } },
      }),
    },
  },
  defaultVariants: { tone: "accent" },
});
export type BarFillVariants = NonNullable<RecipeVariants<typeof barFill>>;

/** As tall as the thumb, so it is easy to press. The line is drawn in the middle. */
export const sliderTrack = style(
  layered({
    position: "relative",
    // The thumb's middle stops at the ends, so leave room for half of it.
    marginInline: `calc(${vars.size.iconLg} / 2)`,
    height: `calc(${vars.size.iconLg} + 2 * ${vars.inset.focusRing})`,
    cursor: "pointer",
    selectors: {
      "&::before": {
        content: '""',
        position: "absolute",
        insetInline: `calc(${vars.size.iconLg} / -2)`,
        top: `calc((100% - ${vars.size.track}) / 2)`,
        boxSizing: "border-box",
        height: vars.size.track,
        border: "1px solid transparent",
        borderRadius: vars.radius.round,
        backgroundColor: bg.neutralStrong,
      },
      "[data-readonly] &": { cursor: "default" },
      "&[data-disabled]": { opacity: vars.opacity.disabled, cursor: "not-allowed" },
    },
  }),
);
export const sliderFill = style(
  layered({
    selectors: {
      // React Aria sets this box's place and size itself, so the line is drawn inside it.
      "&::before": {
        content: '""',
        position: "absolute",
        insetInlineStart: `calc(${vars.size.iconLg} / -2)`,
        insetInlineEnd: 0,
        top: `calc((100% - ${vars.size.track}) / 2)`,
        height: vars.size.track,
        borderRadius: vars.radius.round,
        backgroundColor: bg.accent,
        "@media": { "(forced-colors: active)": { backgroundColor: "Highlight" } },
      },
      "[data-readonly] &::before": { backgroundColor: fg.muted },
    },
  }),
);
export const sliderThumb = style(
  layered({
    boxSizing: "border-box",
    top: "50%",
    width: vars.size.iconLg,
    height: vars.size.iconLg,
    border: `2px solid ${border.accent}`,
    borderRadius: vars.radius.round,
    backgroundColor: bg.default,
    boxShadow: vars.shadow.sm,
    cursor: "grab",
    outline: "none",
    selectors: {
      "&[data-hovered]": { backgroundColor: bg.selected },
      "&[data-dragging]": { backgroundColor: bg.selectedPressed, cursor: "grabbing" },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 2 },
      "[data-readonly] &": { borderColor: fg.muted, backgroundColor: bg.subtle, boxShadow: "none", cursor: "default" },
      "&[data-disabled]": { cursor: "not-allowed" },
    },
  }),
);

const spin = keyframes({ to: { transform: "rotate(360deg)" } });
export const spinner = recipe({
  base: layered({
    boxSizing: "border-box",
    flex: "none",
    display: "inline-block",
    border: "2px solid currentColor",
    borderTopColor: "transparent",
    borderRadius: vars.radius.round,
    color: fg.accent,
    verticalAlign: "middle",
    animation: `${spin} 800ms linear infinite`,
    "@media": { "(prefers-reduced-motion: reduce)": { animationDuration: "3s" } },
  }),
  variants: {
    size: {
      sm: layered({ width: vars.size.icon, height: vars.size.icon }),
      md: layered({ width: vars.size.iconLg, height: vars.size.iconLg }),
      lg: layered({ width: vars.size.controlSm, height: vars.size.controlSm, borderWidth: 3 }),
    },
  },
  defaultVariants: { size: "md" },
});
export type SpinnerVariants = NonNullable<RecipeVariants<typeof spinner>>;
