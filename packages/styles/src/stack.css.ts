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
// So the list lines up with what is around it.
globalStyle(`${divided} > :first-child`, layered({ paddingTop: 0 }));
globalStyle(`${divided} > :last-child`, layered({ paddingBottom: 0 }));
