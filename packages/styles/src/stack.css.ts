import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { box } from "./box.css.js";
import { layered } from "./layered.js";

/** The gap a Stack or Grid has until it is given one. A purpose token, so it follows the density. */
export const spaced = style([box, layered({ gap: vars.gap.content })]);

/** Lines between children. The space around each line replaces the gap. */
export const divided = style(layered({ gap: 0 }));
globalStyle(`${divided} > *`, layered({ paddingBlock: vars.inset.rowY }));
globalStyle(`${divided} > * + *`, layered({ borderTop: `1px solid ${vars.border.default}` }));
// An `Item` people can press fills when hovered, up to the lines. So it keeps its room at the edges, and is square, or the lines would curve.
const pressable = ":has(> * > * > [data-item-link])";
globalStyle(`${divided} > ${pressable}`, layered({ borderRadius: 0 }));
// The others line up with what is around the list.
globalStyle(`${divided} > :first-child:not(${pressable})`, layered({ paddingTop: 0 }));
globalStyle(`${divided} > :last-child:not(${pressable})`, layered({ paddingBottom: 0 }));
