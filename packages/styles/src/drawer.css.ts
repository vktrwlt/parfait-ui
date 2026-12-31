import { globalStyle, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { dialogBody } from "./dialog.css.js";
import { eases, layered } from "./layered.js";

const { bg, border, fg } = vars;
const corner = vars.radius.surface;
const side = { width: `min(${vars.width.sm}, calc(100% - ${vars.size.controlMd}))`, height: "100%" };

/** Added to the dialog's overlay. */
export const drawerOverlay = recipe({
  base: layered({ padding: 0, alignItems: "stretch" }),
  variants: {
    placement: {
      start: layered({ justifyContent: "flex-start" }),
      end: layered({ justifyContent: "flex-end" }),
      bottom: layered({ alignItems: "flex-end" }),
    },
  },
  defaultVariants: { placement: "end" },
});
export const drawerPanel = recipe({
  base: layered({
    boxSizing: "border-box",
    display: "flex",
    border: "0 solid",
    borderColor: border.default,
    backgroundColor: bg.default,
    color: fg.default,
    boxShadow: vars.shadow.lg,
    transition: eases("move", "transform"),
    "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
  }),
  variants: {
    // Only the corners away from the screen's edge are round.
    placement: {
      start: layered({
        ...side,
        borderInlineEndWidth: 1,
        borderStartEndRadius: corner,
        borderEndEndRadius: corner,
        selectors: {
          "&[data-entering], &[data-exiting]": { transform: "translateX(-100%)" },
          "&:dir(rtl)[data-entering], &:dir(rtl)[data-exiting]": { transform: "translateX(100%)" },
        },
      }),
      end: layered({
        ...side,
        borderInlineStartWidth: 1,
        borderStartStartRadius: corner,
        borderEndStartRadius: corner,
        selectors: {
          "&[data-entering], &[data-exiting]": { transform: "translateX(100%)" },
          "&:dir(rtl)[data-entering], &:dir(rtl)[data-exiting]": { transform: "translateX(-100%)" },
        },
      }),
      bottom: layered({
        width: "100%",
        maxHeight: "85%",
        borderTopWidth: 1,
        borderStartStartRadius: corner,
        borderStartEndRadius: corner,
        selectors: { "&[data-entering], &[data-exiting]": { transform: "translateY(100%)" } },
      }),
    },
  },
  defaultVariants: { placement: "end" },
});
export type DrawerVariants = NonNullable<RecipeVariants<typeof drawerPanel>>;

/** Added to the dialog's inside. The middle takes the room left, so the buttons stay at the bottom. */
export const drawer = style(layered({ minHeight: 0 }));
globalStyle(`${drawer} ${dialogBody}, ${drawer} > form`, layered({ flexGrow: 1 }));

/** A command list over the page. Near the top, so it stays put while its list gets shorter. */
export const commandOverlay = style(layered({ alignItems: "flex-start", paddingTop: "12vh" }));
export const commandPanel = style(layered({ overflow: "hidden" }));
export const command = style(layered({ display: "flex", flexDirection: "column", width: "100%", minWidth: 0, outline: "none" }));
export const commandSearch = style(
  layered({
    display: "flex",
    alignItems: "center",
    minHeight: vars.size.controlLg,
    borderBottom: `1px solid ${border.default}`,
    // The corners of the card it is usually in.
    borderStartStartRadius: corner,
    borderStartEndRadius: corner,
    // Over the page it is the only thing with focus, so a ring there would say nothing.
    selectors: { "&:focus-within:not([role=dialog] *)": { outline: `2px solid ${border.focus}`, outlineOffset: -2 } },
  }),
);
export const commandList = style(layered({ maxHeight: 360, overflowY: "auto" }));

/** The content of a hover card. `popup` draws the box. */
export const hoverCard = style(
  layered({ width: vars.width.xs, maxWidth: `calc(100vw - 2 * ${vars.inset.screen})`, padding: vars.inset.panel, lineHeight: vars.lineHeight.text }),
);

/** Where a right-click landed. */
export const contextPoint = style(layered({ position: "fixed", width: 1, height: 1, padding: 0, border: 0, opacity: 0, pointerEvents: "none" }));

export const menubar = style(
  layered({
    boxSizing: "border-box",
    display: "inline-flex",
    flexWrap: "wrap",
    gap: vars.inset.popup,
    maxWidth: "100%",
    padding: vars.inset.popup,
    border: `1px solid ${border.default}`,
    borderRadius: vars.radius.surface,
    backgroundColor: bg.default,
  }),
);
