import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { layered } from "./layered.js";

/** Points one under the other. Added to `text`, which sets the size and color. */
export const list = style(
  layered({
    paddingInlineStart: vars.list.padding,
    fontVariantNumeric: "tabular-nums",
    selectors: { "&:is(ul)": { listStyleType: "disc" }, "&:is(ol)": { listStyleType: "decimal" } },
  }),
);
globalStyle(`${list} > li + li`, layered({ marginTop: vars.gap.points }));
globalStyle(`${list} > li::marker`, layered({ color: vars.fg.muted }));
// A list inside a point is more of the same list.
globalStyle(`${list} ${list}`, layered({ marginTop: vars.gap.points }));
