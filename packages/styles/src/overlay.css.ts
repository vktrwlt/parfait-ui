import { style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { eases, layered, onGrid } from "./layered.js";

const { bg, border, fg } = vars;
const fade = {
  transition: eases("popup", "opacity"),
  selectors: { "&[data-entering], &[data-exiting]": { opacity: 0 } },
  "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
} as const;

export const tooltip = style(
  layered({
    ...fade,
    boxSizing: "border-box",
    maxWidth: `min(${vars.width.xs}, calc(100vw - 2 * ${vars.inset.screen}))`,
    paddingBlock: vars.tooltip.paddingY,
    paddingInline: vars.tooltip.padding,
    // Windows high contrast mode drops backgrounds, but draws this.
    border: "1px solid transparent",
    borderRadius: vars.radius.item,
    backgroundColor: vars.tooltip.bg,
    color: vars.tooltip.fg,
    boxShadow: vars.shadow.md,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    overflowWrap: "break-word",
  }),
);

/** The inside of a popover. `popup` draws the box around it. */
export const popover = style(
  layered({
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: vars.gap.message,
    padding: vars.inset.panel,
    lineHeight: vars.lineHeight.text,
    outline: "none",
  }),
);

export const toastRegion = style(
  layered({
    position: "fixed",
    insetBlockEnd: 0,
    insetInlineEnd: 0,
    zIndex: vars.zIndex.toast,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column-reverse",
    gap: vars.gap.message,
    width: `min(${vars.width.sm}, 100vw)`,
    padding: vars.inset.screen,
    outline: "none",
    selectors: { "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: -2 } },
  }),
);
export const toast = style(
  layered({
    boxSizing: "border-box",
    display: "flex",
    alignItems: "flex-start",
    gap: vars.gap.message,
    padding: vars.inset.panel,
    border: `1px solid ${border.default}`,
    borderRadius: vars.radius.surface,
    backgroundColor: bg.default,
    color: fg.default,
    boxShadow: vars.shadow.md,
    lineHeight: vars.lineHeight.text,
    outline: "none",
    selectors: { "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 2 } },
  }),
);
export const toastIcon = style(
  layered({
    flex: "none",
    width: vars.size.iconLg,
    height: vars.size.iconLg,
    // Level with the close button.
    marginTop: `calc((${vars.size.controlSm} - ${vars.size.iconLg}) / 2)`,
    selectors: {
      "[data-tone=info] > &": { color: fg.info },
      "[data-tone=success] > &": { color: fg.success },
      "[data-tone=warning] > &": { color: fg.warning },
      "[data-tone=danger] > &": { color: fg.danger },
    },
  }),
);
export const toastContent = style(
  layered({
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: vars.gap.title,
    flex: 1,
    minWidth: 0,
    overflowWrap: "anywhere",
    paddingTop: `calc((${vars.size.controlSm} - 1lh) / 2)`,
  }),
);
export const toastTitle = style(layered({ fontWeight: vars.fontWeight.bold }));
