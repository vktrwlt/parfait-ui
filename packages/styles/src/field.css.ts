import { style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { besideText, eases, layered, oneLine, onGrid, turnsOver } from "./layered.js";

const { bg, border, fg } = vars;

/**
 * Lifts text to where the text of a button stands, so both share a line. An input can't trim its line as `centeredText`
 * does, so it gets room under the text. Measured with the font of Windows, in Edge.
 */
export const fieldTextLift = "0.05em";

export const field = style(
  layered({
    display: "flex",
    flexDirection: "column",
    gap: vars.gap.label,
    minWidth: 0,
  }),
);

export const fieldLabel = style(
  layered({
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    fontWeight: vars.fontWeight.bold,
    selectors: {
      // Help text is not faded: it often explains why the field is off.
      "[data-disabled] > &": { opacity: vars.opacity.disabled },
      // The second value hides the star from screen readers, which already hear "required".
      "[data-required] > &::after": { content: ['" *"', '" *" / ""'], color: fg.danger },
    },
  }),
);

export const fieldInput = style(
  layered({
    boxSizing: "border-box",
    width: "100%",
    minHeight: vars.size.controlMd,
    margin: 0,
    paddingBlock: 0,
    paddingInline: vars.inset.input,
    border: `1px solid ${vars.input.border}`,
    borderRadius: vars.input.radius,
    backgroundColor: vars.input.bg,
    color: fg.default,
    fontFamily: "inherit",
    // iOS zooms the page when an input's text is under 16px.
    fontSize: vars.fontSize.body,
    outline: "none",
    transition: eases("state", "border-color"),
    selectors: {
      "&::placeholder": { color: fg.muted, opacity: 1 },
      "input&:not([type=color], [type=file])": { paddingBottom: fieldTextLift },
      "&[data-hovered]": { borderColor: vars.input.borderHovered },
      // A color is a swatch, not text.
      "&[type=color]": { height: vars.size.controlMd, padding: vars.inset.focusRing, cursor: "pointer" },
      "&[type=color]::-webkit-color-swatch-wrapper": { padding: 0 },
      "&[type=color]::-webkit-color-swatch": { border: 0, borderRadius: vars.radius.item },
      // To read and copy, not to change. Still sharp, unlike what is off.
      "[data-readonly] &": { backgroundColor: bg.subtle, borderColor: border.default, textOverflow: "ellipsis" },
      "&[data-invalid]": { borderColor: border.danger },
      "&[data-invalid][data-hovered]": { borderColor: border.dangerHovered },
      // Drawn over the border, so it reads as one thicker line.
      "&[data-focused], &[data-focus-within]": { outline: `2px solid ${border.focus}`, outlineOffset: -1 },
      "&[data-focused][data-invalid], &[data-focus-within][data-invalid]": { outlineColor: border.danger },
      "&[data-disabled]": { opacity: vars.opacity.disabled, backgroundColor: bg.neutral, cursor: "not-allowed" },
    },
    "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
  }),
);

/** Added to `fieldInput`, to make it a frame around a bare input and its buttons. */
export const fieldGroup = style(layered({ display: "flex", alignItems: "stretch", padding: 0, cursor: "text" }));

/** The input inside a `fieldGroup`. The frame draws the edge and the focus ring. */
export const fieldBare = style(
  layered({
    boxSizing: "border-box",
    flex: 1,
    alignSelf: "stretch",
    width: "100%",
    minWidth: 0,
    margin: 0,
    paddingBlock: `0 ${fieldTextLift}`,
    paddingInline: vars.inset.input,
    border: 0,
    backgroundColor: "transparent",
    color: "inherit",
    font: "inherit",
    outline: "none",
    selectors: {
      "&::placeholder": { color: fg.muted, opacity: 1 },
      // The system's own clear button takes its place.
      "&::-webkit-search-cancel-button": { display: "none" },
    },
  }),
);

/** A small button inside a `fieldGroup`. */
export const fieldAction = style(
  layered({
    boxSizing: "border-box",
    flex: "none",
    display: "grid",
    placeItems: "center",
    // As wide as it is high, inside the 1px edge of the frame.
    width: `calc(${vars.size.controlMd} - 2 * ${vars.inset.focusRing} - 2px)`,
    margin: vars.inset.focusRing,
    padding: 0,
    border: 0,
    borderRadius: vars.radius.item,
    backgroundColor: "transparent",
    color: fg.muted,
    cursor: "pointer",
    outline: "none",
    selectors: {
      // Two buttons side by side share one gap.
      "& + &": { marginInlineStart: 0 },
      "&[data-hovered]": { backgroundColor: bg.ghostHovered, color: fg.default },
      "&[data-pressed]": { backgroundColor: bg.ghostPressed, color: fg.default },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: -1 },
      "&[data-disabled]": { opacity: vars.opacity.disabled, cursor: "not-allowed" },
      // The frame has faded already, with everything in it.
      "[data-disabled] > &[data-disabled]": { opacity: 1 },
      // Nothing to clear yet.
      "[data-empty] &": { visibility: "hidden" },
      // It would do nothing.
      "[data-readonly] &": { display: "none" },
    },
  }),
);
export const fieldIcon = style(layered({ width: vars.size.icon, height: vars.size.icon }));
/** The arrow of a button that opens a list. */
export const fieldArrow = style(layered({ width: vars.size.icon, height: vars.size.icon, ...turnsOver() }));
/** An icon before the text. */
export const fieldLeadingIcon = style(
  layered({
    flex: "none",
    alignSelf: "center",
    width: vars.size.icon,
    height: vars.size.icon,
    marginInlineStart: vars.inset.input,
    marginInlineEnd: `calc(${vars.gap.inline} - ${vars.inset.input})`,
    color: fg.muted,
    ...besideText,
  }),
);

/** Dates and times: a row of parts, each typed on its own. */
export const fieldSegments = style(
  layered({ display: "flex", alignItems: "center", paddingBlock: `0 ${fieldTextLift}`, cursor: "text", whiteSpace: "nowrap" }),
);
/** Added to `fieldInput` for times: as wide as a time, not as the form. Room for two digits, so it stays still while typing. */
export const fieldTime = style(
  layered({
    width: "fit-content",
    maxWidth: "100%",
    minWidth: `calc(5.75ch + 2px + 2 * ${vars.inset.input})`,
    fontVariantNumeric: "tabular-nums",
    selectors: { "&:has([data-type=dayPeriod])": { minWidth: `calc(9.5ch + 2px + 2 * ${vars.inset.input})` } },
  }),
);
/** Two dates in one box, with a dash between. On a small phone, the second date goes under the first. */
export const fieldRange = style(layered({ flexWrap: "wrap", alignContent: "center" }));
export const fieldRangeDate = style(layered({ display: "inline-flex" }));
export const fieldRangeDash = style(
  layered({ paddingInline: vars.gap.title, color: fg.muted, selectors: { "[data-readonly] :has([data-placeholder]) > &": { opacity: 0 } } }),
);
export const fieldSegment = style(
  layered({
    paddingInline: 1,
    borderRadius: vars.radius.mark,
    fontVariantNumeric: "tabular-nums",
    outline: "none",
    selectors: {
      // The text starts where it does in other inputs.
      "&:first-child": { marginInlineStart: -1 },
      // Unseen marks for the reading direction stand around a time.
      "&[data-type=literal]:first-child, &[data-type=literal]:last-child": { paddingInline: 0 },
      "&[data-placeholder]": { color: fg.muted },
      // Nobody can fill it in, so an empty one stays empty.
      "[data-readonly] :has(> [data-placeholder]) > &": { opacity: 0 },
      "&[data-type=literal]": { color: fg.muted, whiteSpace: "pre" },
      "&[data-focused]": { backgroundColor: bg.accent, color: fg.onAccent },
    },
  }),
);

/** Added to `fieldInput` for picking files. The button is the browser's own, dressed as ours. */
export const fieldFile = style(
  layered({
    paddingInlineStart: vars.inset.focusRing,
    color: fg.muted,
    lineHeight: `calc(${vars.size.controlMd} - 2px)`,
    cursor: "pointer",
    selectors: {
      "&::file-selector-button": {
        boxSizing: "border-box",
        height: `calc(${vars.size.controlMd} - 2 * ${vars.inset.focusRing} - 2px)`,
        marginBlock: vars.inset.focusRing,
        marginInlineStart: 0,
        marginInlineEnd: vars.gap.message,
        paddingInline: vars.inset.controlSm,
        border: `1px solid ${border.strong}`,
        borderRadius: vars.radius.item,
        backgroundColor: bg.control,
        color: fg.default,
        fontFamily: "inherit",
        fontSize: vars.fontSize.label,
        fontWeight: vars.fontWeight.bold,
        verticalAlign: "top",
        lineHeight: oneLine,
        cursor: "inherit",
      },
      "&:active::file-selector-button": { backgroundColor: bg.controlPressed },
      "&:focus-visible": { outline: `2px solid ${border.focus}`, outlineOffset: -1 },
      "&[data-invalid]:focus-visible": { outlineColor: border.danger },
      "&[data-disabled]::file-selector-button": { cursor: "not-allowed" },
    },
    "@media": {
      "(hover: hover)": {
        selectors: {
          "&:hover:not(:disabled)": { borderColor: vars.input.borderHovered },
          "&[data-invalid]:hover:not(:disabled)": { borderColor: border.dangerHovered },
          "&:hover:not(:active, :disabled)::file-selector-button": { backgroundColor: bg.controlHovered },
        },
      },
    },
  }),
);

/** Several fields about one thing. */
export const fieldset = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.fields, minWidth: 0, margin: 0, padding: 0, border: 0 }));
export const fieldsetLegend = style(
  layered({
    // Browsers place a legend by their own rules, without the gap. A float makes it an ordinary part.
    float: "left",
    padding: 0,
    fontFamily: vars.font.heading,
    fontSize: vars.fontSize.title,
    fontWeight: vars.fontWeight.heading,
    lineHeight: onGrid(vars.lineHeight.heading),
  }),
);
export const fieldsetDescription = style(
  layered({ marginTop: `calc(${vars.gap.title} - ${vars.gap.fields})`, color: fg.muted, lineHeight: vars.lineHeight.text }),
);

/** Added to `fieldInput`. */
export const fieldTextArea = style(
  layered({
    display: "block",
    paddingBlock: vars.inset.inputY,
    lineHeight: vars.lineHeight.text,
    // Sideways would break out of the form.
    resize: "vertical",
  }),
);

export const fieldDescription = style(layered({ fontSize: vars.fontSize.label, lineHeight: onGrid(vars.lineHeight.text), color: fg.muted }));

export const fieldError = style(layered({ fontSize: vars.fontSize.label, lineHeight: onGrid(vars.lineHeight.text), color: fg.danger }));
