import { globalStyle, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { field } from "./field.css.js";
import { eases, layered, onGrid } from "./layered.js";

const { bg, border, fg } = vars;
const noMotion = { "(prefers-reduced-motion: reduce)": { transition: "none" } };

export const dialogOverlay = style(
  layered({
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: vars.zIndex.dialog,
    boxSizing: "border-box",
    width: "100%",
    // React Aria keeps this in step with on-screen keyboards.
    height: "var(--visual-viewport-height, 100dvh)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: vars.inset.screen,
    backgroundColor: bg.overlay,
    transition: eases("move", "opacity"),
    selectors: { "&[data-entering], &[data-exiting]": { opacity: 0 } },
    "@media": noMotion,
  }),
);

/** The visible box. */
export const dialogPanel = recipe({
  base: layered({
    boxSizing: "border-box",
    display: "flex",
    width: "100%",
    maxHeight: "100%",
    border: `1px solid ${border.default}`,
    borderRadius: vars.dialog.radius,
    backgroundColor: vars.dialog.bg,
    color: fg.default,
    boxShadow: vars.shadow.lg,
    transition: eases("move", "transform"),
    selectors: { "&[data-entering], &[data-exiting]": { transform: "scale(0.97)" } },
    "@media": noMotion,
  }),
  variants: {
    size: {
      sm: layered({ maxWidth: vars.width.sm }),
      md: layered({ maxWidth: vars.width.md }),
      lg: layered({ maxWidth: vars.width.lg }),
    },
  },
  defaultVariants: { size: "md" },
});

export type DialogVariants = NonNullable<RecipeVariants<typeof dialogPanel>>;

export const dialog = style(
  layered({
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: vars.gap.content,
    flex: 1,
    minWidth: 0,
    padding: vars.inset.surface,
    outline: "none",
  }),
);

/** A form around the body and footer keeps their spacing, and the body still scrolls. */
globalStyle(`${dialog} > form`, layered({ display: "flex", flexDirection: "column", gap: vars.gap.content, minHeight: 0 }));

export const dialogTitle = style(
  layered({
    margin: 0,
    fontFamily: vars.font.heading,
    fontSize: vars.fontSize.title,
    fontWeight: vars.fontWeight.heading,
    lineHeight: onGrid(vars.lineHeight.heading),
  }),
);

/** Scrolls when the content is tall, so the title and buttons stay in view. */
export const dialogBody = style(
  layered({
    display: "flex",
    flexDirection: "column",
    gap: vars.gap.content,
    minHeight: 0,
    overflowY: "auto",
    // Room for focus rings, which scrolling would otherwise cut off.
    margin: `calc(-1 * ${vars.inset.focusRing})`,
    padding: vars.inset.focusRing,
    borderRadius: vars.radius.item,
    outline: "none",
    // Text that scrolls is a stop for the keyboard.
    selectors: { "&:focus-visible": { outline: `2px solid ${border.focus}`, outlineOffset: 2 } },
    lineHeight: vars.lineHeight.text,
  }),
);

// Several fields in a dialog are as far apart as in any form.
globalStyle(`${dialogBody}:has(> ${field} ~ ${field})`, layered({ gap: vars.gap.fields }));

export const dialogFooter = style(
  layered({
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: vars.gap.inline,
    // On top of the gap every part has.
    marginTop: `calc(${vars.gap.actions} - ${vars.gap.content})`,
  }),
);
