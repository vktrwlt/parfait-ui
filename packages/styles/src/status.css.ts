import { fallbackVar, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { besideText, layered, oneLine } from "./layered.js";
import { fillOnTint } from "./layers.css.js";

const { bg, border, fg, gap } = vars;
const pair = (backgroundColor: string, color: string) => layered({ backgroundColor, color });
const box = (backgroundColor: string, color: string, borderColor: string) => layered({ backgroundColor, color, borderColor });
const status = {
  info: pair(bg.infoSubtle, fg.info),
  success: pair(bg.successSubtle, fg.success),
  warning: pair(bg.warningSubtle, fg.warning),
  danger: pair(bg.dangerSubtle, fg.danger),
};

export const badge = recipe({
  base: layered({
    display: "inline-flex",
    alignItems: "center",
    gap: vars.gap.label,
    boxSizing: "border-box",
    // A height of its own: the box of its text ends at the capitals.
    minHeight: `calc(${oneLine} + 2 * ${vars.badge.paddingY})`,
    paddingInline: vars.badge.padding,
    borderRadius: vars.badge.radius,
    fontSize: vars.fontSize.label,
    fontWeight: vars.fontWeight.bold,
    lineHeight: oneLine,
    whiteSpace: "nowrap",
  }),
  variants: {
    tone: { neutral: pair(fallbackVar(fillOnTint, bg.neutral), fg.default), accent: pair(fallbackVar(fillOnTint, bg.accentSubtle), fg.accent), ...status },
  },
  defaultVariants: { tone: "neutral" },
});
export type BadgeVariants = NonNullable<RecipeVariants<typeof badge>>;

export const alert = recipe({
  base: layered({
    display: "flex",
    gap: vars.gap.message,
    boxSizing: "border-box",
    padding: vars.inset.message,
    borderRadius: vars.radius.control,
    lineHeight: vars.lineHeight.text,
    border: "1px solid",
  }),
  variants: {
    tone: {
      info: box(bg.infoSubtle, fg.info, border.infoSubtle),
      success: box(bg.successSubtle, fg.success, border.successSubtle),
      warning: box(bg.warningSubtle, fg.warning, border.warningSubtle),
      danger: box(bg.dangerSubtle, fg.danger, border.dangerSubtle),
    },
  },
  defaultVariants: { tone: "info" },
});
export type AlertVariants = NonNullable<RecipeVariants<typeof alert>>;

const icon = vars.size.iconLg;
export const alertIcon = style(
  // Centered on the first line of text, whatever its size.
  layered({ flex: "none", width: icon, height: icon, marginTop: `calc((1lh - ${icon}) / 2)`, ...besideText }),
);
/** The icon and title carry the color. Longer text stays in the normal one. */
export const alertContent = style(layered({ display: "flex", flexDirection: "column", gap: gap.title, flex: 1, minWidth: 0, color: fg.default }));
export const alertActions = style(
  layered({
    display: "flex",
    flexWrap: "wrap",
    gap: gap.inline,
    selectors: { "* + &": { marginTop: gap.message } },
  }),
);
export const alertTitle = style(layered({ fontWeight: vars.fontWeight.bold }));
