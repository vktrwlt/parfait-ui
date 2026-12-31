import { style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { besideText, eases, layered } from "./layered.js";

const { bg, border, fg } = vars;
const quick = { "(prefers-reduced-motion: reduce)": { transition: "none" } };

/** The whole row, text included, is the click target. */
export const choice = style(
  layered({
    position: "relative",
    display: "flex",
    alignItems: "flex-start",
    gap: vars.gap.inline,
    width: "fit-content",
    fontSize: vars.fontSize.body,
    lineHeight: vars.lineHeight.text,
    cursor: "pointer",
    selectors: { "&[data-readonly], [data-readonly] &": { cursor: "default" }, "&[data-disabled]": { opacity: vars.opacity.disabled, cursor: "not-allowed" } },
  }),
);

/** A choice with the text under it. */
export const choiceField = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.label, width: "fit-content", minWidth: 0 }));

/** Lines up with the label, not the mark. */
export const choiceHelp = style(layered({ paddingInlineStart: `calc(${vars.size.mark} + ${vars.gap.inline})` }));

/** A lone checkbox has no label above it to carry the star. */
export const choiceRequired = style(layered({ selectors: { "[data-required] > &::after": { content: ['" *"', '" *" / ""'], color: fg.danger } } }));

/** In a group, matches the space between stacked fields' parts. */
export const choiceGroup = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.choices, minWidth: 0 }));

const mark = {
  boxSizing: "border-box",
  flex: "none",
  display: "grid",
  placeItems: "center",
  width: vars.size.mark,
  height: vars.size.mark,
  // Centered on the first line of text, whatever its size.
  marginTop: `calc((1lh - ${vars.size.mark}) / 2)`,
  ...besideText,
  border: `1px solid ${border.control}`,
  backgroundColor: bg.default,
  color: fg.onAccent,
  transition: eases("state", "background-color", "border-color"),
  "@media": quick,
} as const;

const markStates = {
  // A fill too, for with an error the edge stays red.
  "[data-hovered] > &": { borderColor: border.controlHovered, backgroundColor: bg.ghostHovered },
  "[data-pressed] > &": { borderColor: border.controlHovered, backgroundColor: bg.ghostPressed },
  // Clear, so the fill shows through it. Windows high contrast mode still draws it.
  "[data-selected] > &, [data-indeterminate] > &": { backgroundColor: bg.accent, borderColor: "transparent" },
  ":is([data-selected], [data-indeterminate])[data-hovered]:not([data-readonly]) > &": { backgroundColor: bg.accentHovered },
  ":is([data-selected], [data-indeterminate])[data-pressed]:not([data-readonly]) > &": { backgroundColor: bg.accentPressed },
  // The accent is for what can be pressed.
  "[data-readonly] &": { backgroundColor: bg.subtle, borderColor: border.control, color: fg.default },
  "[data-invalid] > &": { borderColor: border.danger },
  "[data-focus-visible] > &": { outline: `2px solid ${border.focus}`, outlineOffset: 2 },
  "[data-invalid][data-focus-visible] > &": { outlineColor: border.danger },
};

export const checkboxMark = style(layered({ ...mark, borderRadius: vars.radius.mark, selectors: markStates }));

export const radioMark = style(
  layered({
    ...mark,
    borderRadius: vars.radius.round,
    selectors: {
      ...markStates,
      // Drawn as a border, so Windows high contrast mode shows it too.
      "[data-selected] > &::after": { content: '""', border: "3px solid currentColor", borderRadius: "50%" },
    },
  }),
);

// Only the height is a token. The width and the round part follow from it.
/** The round part, 3px from the edge on every side: 1px of border and 2px of padding. */
const knob = `(${vars.switch.size} - 6px)`;
export const switchTrack = style(
  layered({
    boxSizing: "border-box",
    flex: "none",
    display: "flex",
    alignItems: "center",
    width: `calc(2 * ${vars.switch.size} - 4px)`,
    height: vars.switch.size,
    marginTop: `calc((1lh - ${vars.switch.size}) / 2)`,
    ...besideText,
    padding: 2,
    border: "1px solid transparent",
    borderRadius: vars.radius.round,
    backgroundColor: border.control,
    transition: eases("state", "background-color"),
    "@media": quick,
    selectors: {
      "[data-hovered] > &": { backgroundColor: fg.muted },
      "[data-pressed] > &": { backgroundColor: border.controlHovered },
      "[data-selected] > &": { backgroundColor: bg.accent },
      "[data-selected][data-hovered]:not([data-readonly]) > &": { backgroundColor: bg.accentHovered },
      "[data-selected][data-pressed]:not([data-readonly]) > &": { backgroundColor: bg.accentPressed },
      "[data-focus-visible] > &": { outline: `2px solid ${border.focus}`, outlineOffset: 2 },
      "&::after": {
        content: '""',
        boxSizing: "border-box",
        width: `calc${knob}`,
        height: `calc${knob}`,
        color: bg.default,
        // An edge, which stays when a high contrast mode takes away fills. And a fill, because screens at 125% round the
        // edge down, which would leave a hole in the middle.
        border: `calc(${knob} / 2) solid currentColor`,
        backgroundColor: "currentColor",
        borderRadius: "50%",
        transition: eases("state", "translate"),
        "@media": quick,
      },
      "[data-selected] > &::after": { translate: `calc(${vars.switch.size} - 4px) 0` },
      "[data-selected]:dir(rtl) > &::after": { translate: `calc(4px - ${vars.switch.size}) 0` },
      "[data-readonly] > &": { backgroundColor: bg.subtle, borderColor: border.control },
      "[data-readonly] > &::after": { color: fg.muted },
    },
  }),
);
