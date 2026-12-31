import { style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { besideText, eases, layered, oneLine, onGrid } from "./layered.js";

const { bg, border, fg } = vars;

export const tagList = style(
  layered({
    display: "flex",
    flexWrap: "wrap",
    gap: vars.gap.inline,
    minWidth: 0,
    outline: "none",
    // Without a tag to focus, the keyboard stops at the list itself.
    selectors: { "&[data-empty][data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 2, borderRadius: vars.radius.control } },
  }),
);

/** As high as a tag, so nothing below moves when the last one goes. */
export const tagEmpty = style(
  layered({
    display: "flex",
    alignItems: "center",
    minHeight: vars.tag.size,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    color: fg.muted,
  }),
);

export const tag = style(
  layered({
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    maxWidth: "100%",
    height: vars.tag.size,
    border: `1px solid ${border.strong}`,
    borderRadius: vars.tag.radius,
    backgroundColor: bg.control,
    color: fg.default,
    fontSize: vars.fontSize.label,
    lineHeight: oneLine,
    cursor: "default",
    outline: "none",
    selectors: {
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 2 },
    },
  }),
);

export const tagText = style(
  layered({
    minWidth: 0,
    paddingInline: vars.tag.padding,
    // Only sideways: the text's box ends at its capitals, so a "g" reaches out of it.
    overflowX: "clip",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    // The button brings its own space.
    selectors: { "&:not(:last-child)": { paddingInlineEnd: 0 } },
  }),
);

/** Fills the round end of the tag, so it is easy to hit. The circle behind it is smaller, so it stays clear of the text and the edge. */
export const tagRemove = style(
  layered({
    ...besideText,
    position: "relative",
    isolation: "isolate",
    boxSizing: "border-box",
    flex: "none",
    display: "grid",
    placeItems: "center",
    width: `calc(${vars.tag.size} - 2px)`,
    height: `calc(${vars.tag.size} - 2px)`,
    margin: 0,
    padding: 0,
    border: 0,
    borderRadius: vars.radius.round,
    backgroundColor: "transparent",
    color: fg.muted,
    fontSize: "inherit",
    cursor: "pointer",
    outline: "none",
    transition: eases("state", "color"),
    selectors: {
      "&::before": {
        content: "",
        position: "absolute",
        inset: vars.inset.focusRing,
        zIndex: -1,
        borderRadius: "inherit",
        transition: eases("state", "background-color"),
      },
      "&[data-hovered], &[data-pressed]": { color: fg.default },
      // In dark mode a tag has the grey that a quiet button gets.
      "&[data-hovered]::before": { backgroundColor: bg.neutralHovered },
      "&[data-pressed]::before": { backgroundColor: bg.neutralPressed },
      // Around the circle.
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: `calc(-1 * ${vars.inset.focusRing})` },
    },
    "@media": { "(prefers-reduced-motion: reduce)": { transition: "none", selectors: { "&::before": { transition: "none" } } } },
  }),
);
