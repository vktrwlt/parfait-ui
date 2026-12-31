import { style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { box } from "./box.css.js";
import { layered, onSurface } from "./layered.js";

/** What a card starts from. Its style props are in a later layer, so they win. */
export const card = style([
  // Listed first so this file always comes after it.
  box,
  layered({
    display: "flex",
    flexDirection: "column",
    gap: vars.gap.content,
    minWidth: 0,
    padding: vars.card.padding,
    border: `1px solid ${vars.card.border}`,
    borderRadius: vars.card.radius,
    backgroundColor: vars.card.bg,
    color: vars.fg.default,
    boxShadow: vars.card.shadow,
    ...onSurface,
  }),
]);
