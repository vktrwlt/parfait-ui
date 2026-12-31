import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { layered, oneLine } from "./layered.js";

const { bg, border, fg } = vars;

/** Buttons that touch, with one line between. Side by side is what they are, so in little room their text wraps. */
export const buttonGroup = style(layered({ display: "inline-flex", maxWidth: "100%" }));
const inGroup = `${buttonGroup} > [data-slot=button]`;
globalStyle(inGroup, layered({ minWidth: 0, paddingBlock: vars.inset.itemY, whiteSpace: "normal" }));
// Looks at the buttons only: menus leave hidden elements between them.
globalStyle(`${inGroup}:has(~ [data-slot=button])`, layered({ borderStartEndRadius: 0, borderEndEndRadius: 0 }));
globalStyle(`${inGroup} ~ [data-slot=button]`, layered({ borderStartStartRadius: 0, borderEndStartRadius: 0 }));
// Solid buttons draw the line with their own edge; white ones share one.
globalStyle(`${inGroup} ~ [data-appearance=primary]`, layered({ borderInlineStartColor: fg.onPrimary }));
globalStyle(`${inGroup} ~ [data-appearance=danger]`, layered({ borderInlineStartColor: fg.onDanger }));
globalStyle(`${inGroup} ~ [data-appearance=secondary]`, layered({ marginInlineStart: -1 }));
// Above its neighbours, so they don't cover its edge or focus ring.
globalStyle(`${inGroup}:is([data-focus-visible], [data-selected])`, layered({ zIndex: 1 }));

/** Added to a button that stays pressed. */
export const toggleButton = style(
  layered({
    selectors: {
      "&[data-selected]": { borderColor: border.accent, backgroundColor: bg.selected, color: fg.accent },
      "&[data-selected][data-hovered]": { backgroundColor: bg.selectedHovered, color: fg.accentHovered },
      "&[data-selected][data-pressed]": { backgroundColor: bg.selectedPressed, color: fg.accentPressed },
    },
  }),
);

export const kbd = style(
  layered({
    boxSizing: "border-box",
    display: "inline-block",
    paddingInline: vars.kbd.padding,
    border: `1px solid ${border.strong}`,
    borderRadius: vars.radius.mark,
    backgroundColor: bg.subtle,
    color: fg.muted,
    fontFamily: "inherit",
    fontSize: vars.fontSize.label,
    lineHeight: `calc(${oneLine} - 2px)`,
    whiteSpace: "nowrap",
    // As wide as it is tall, for a single letter.
    minWidth: "calc(1lh + 2px)",
    textAlign: "center",
  }),
);
