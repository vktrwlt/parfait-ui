import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { fieldset } from "./field.css.js";
import { layered } from "./layered.js";

const { gap } = vars;

/** Fields one below the other. Inside a dialog, `dialog.css.ts` sets the space between body and buttons. */
export const form = style(layered({ display: "flex", flexDirection: "column", gap: gap.fields, minWidth: 0, margin: 0 }));

// A section stands further from its neighbours than its own fields do from each other.
globalStyle(`${form} > ${fieldset} + *, ${form} > * + ${fieldset}`, layered({ marginTop: `calc(${gap.section} - ${gap.fields})` }));

export const formActions = style(layered({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: gap.inline }));
// After the rule above, so buttons that follow a section keep their own distance.
globalStyle(`${form} > * + ${formActions}`, layered({ marginTop: `calc(${gap.actions} - ${gap.fields})` }));
