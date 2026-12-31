import { globalStyle, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { fieldTextLift } from "./field.css.js";
import { besideText, eases, layered, oneLine, onFill, onGrid, turnsOver } from "./layered.js";

const { bg, border, fg } = vars;

/** The floating box behind Select's options and Menu's items. */
export const popup = style(
  layered({
    boxSizing: "border-box",
    minWidth: "max(var(--trigger-width, 0px), 160px)",
    maxWidth: `min(${vars.width.sm}, calc(100vw - 2 * ${vars.inset.screen}))`,
    overflow: "auto",
    border: `1px solid ${border.default}`,
    borderRadius: vars.radius.surface,
    backgroundColor: bg.default,
    color: fg.default,
    boxShadow: vars.shadow.md,
    outline: "none",
    transition: eases("popup", "opacity"),
    selectors: { "&[data-entering], &[data-exiting]": { opacity: 0 } },
    "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
  }),
);

export const popupList = style(layered({ padding: vars.inset.popup, outline: "none" }));

export const popupItem = recipe({
  base: layered({
    display: "flex",
    alignItems: "center",
    gap: vars.gap.inline,
    boxSizing: "border-box",
    minHeight: vars.size.item,
    paddingBlock: vars.inset.itemY,
    paddingInline: vars.inset.item,
    borderRadius: vars.radius.item,
    color: fg.default,
    fontSize: vars.fontSize.body,
    lineHeight: vars.lineHeight.text,
    textDecoration: "none",
    cursor: "pointer",
    outline: "none",
    selectors: {
      "[role=option] + &, [role^=menuitem] + &": { marginTop: vars.gap.rows },
      // The pointer moves the focus in a list. An item stays filled while its submenu is open.
      "&[data-focused], &[data-open]": { backgroundColor: bg.ghostHovered },
      "&[data-pressed]": { backgroundColor: bg.ghostPressed },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: -2 },
      "&[data-disabled]": { opacity: vars.opacity.disabled, cursor: "not-allowed" },
    },
  }),
  variants: {
    tone: {
      neutral: {},
      danger: layered({
        color: fg.danger,
        selectors: {
          "&[data-focused]": { backgroundColor: bg.dangerSubtle },
          "&[data-pressed]": { backgroundColor: bg.dangerSubtlePressed, color: fg.dangerPressed },
        },
      }),
    },
  },
  defaultVariants: { tone: "neutral" },
});
globalStyle(`${popupItem.classNames.base}:is([data-focused], [data-open], [data-pressed]) > *`, layered(onFill));
export type PopupItemVariants = NonNullable<RecipeVariants<typeof popupItem>>;

export const popupItemText = style(layered({ flex: 1, minWidth: 0 }));
/** A checkbox and its text. The box brings its own space above, to center on the first line. */
export const popupItemChoice = style(layered({ flex: 1, display: "flex", alignItems: "flex-start", gap: vars.gap.inline, minWidth: 0 }));
/** An icon before the text. */
export const popupItemIcon = style(
  layered({ flex: "none", display: "inline-flex", color: fg.muted, selectors: { "[data-tone=danger] > &": { color: "inherit" } } }),
);
/** Keys, or an arrow, at the far end. */
export const popupItemEnd = style(
  layered({
    flex: "none",
    marginInlineStart: vars.gap.message,
    color: fg.muted,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    fontFamily: "inherit",
    selectors: { "[data-tone=danger] > &": { color: "inherit" } },
  }),
);
globalStyle(`:is(${popupItemIcon}, ${popupItemEnd}) > svg`, layered(besideText));
/** Always takes up space, so text doesn't move when the choice changes. */
export const popupItemCheck = style(
  layered({
    flex: "none",
    width: vars.size.icon,
    height: vars.size.icon,
    visibility: "hidden",
    color: fg.accent,
    ...besideText,
    selectors: { "[data-selected] > &": { visibility: "visible" } },
  }),
);
/** The name of a group of options. */
export const popupHeader = style(
  layered({
    paddingBlock: vars.inset.itemY,
    paddingInline: vars.inset.item,
    color: fg.muted,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    fontWeight: vars.fontWeight.bold,
  }),
);
export const popupGroup = style(
  layered({
    selectors: {
      "& + &, [role=option] + &, [role^=menuitem] + &": { marginTop: vars.inset.popup, paddingTop: vars.inset.popup, borderTop: `1px solid ${border.default}` },
    },
  }),
);
export const popupEmpty = style(layered({ paddingBlock: vars.inset.itemY, paddingInline: vars.inset.item, color: fg.muted, lineHeight: vars.lineHeight.text }));
export const popupSeparator = style(layered({ height: 1, margin: `${vars.inset.popup} 0`, border: 0, backgroundColor: border.default }));

/** Added to an input's look, to make it a button that opens the list. */
export const selectTrigger = style(
  layered({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: vars.gap.inline,
    lineHeight: oneLine,
    textAlign: "start",
    cursor: "pointer",
    selectors: {
      // While its list is open too.
      "&[data-pressed]": { borderColor: vars.input.borderHovered },
      "[data-invalid] > &": { borderColor: border.danger },
      "[data-invalid] > &:is([data-hovered], [data-pressed])": { borderColor: border.dangerHovered },
      "[data-invalid] > &[data-focused]": { outlineColor: border.danger },
    },
  }),
);
export const selectValue = style(
  layered({
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    paddingBottom: fieldTextLift,
    selectors: { "&[data-placeholder]": { color: fg.muted } },
  }),
);
export const selectChevron = style(layered({ flex: "none", width: vars.size.icon, height: vars.size.icon, color: fg.muted, ...besideText, ...turnsOver() }));
