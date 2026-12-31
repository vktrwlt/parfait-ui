import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { layered, oneLine } from "./layered.js";

const { bg, border, fg } = vars;

const week = `(7 * ${vars.calendar.size} + 6 * ${vars.gap.rows})`;
const twoMonths = `(2 * ${week} + ${vars.gap.content})`;
/** What the popup has around the days: room on each side, and its edge. */
const around = `(2 * ${vars.inset.panel} + 2px)`;
/** Where a popup has room on a phone: 12px stay free on each side. */
const screen = "(100vw - 24px)";
/**
 * A width of its own, so it stays in line with its field when it has to scroll. The scrollbar goes in the room beside
 * the days, which is why `calendar` leaves that side to the popup.
 */
export const calendarPopup = style(
  layered({
    minWidth: 0,
    maxWidth: `calc${screen}`,
    width: `calc(${week} + ${around})`,
    overflowX: "hidden",
    scrollbarWidth: "thin",
  }),
);
/** As wide as its days, so the arrows stay beside the month. In less room, the days get narrower. */
export const calendarBox = style(layered({ width: `calc${week}`, minWidth: 0, maxWidth: "100%" }));
/** The same in the popup of a date picker, with room around it. */
export const calendar = style(
  layered({
    width: `calc${week}`,
    maxWidth: `calc(${screen} - ${around})`,
    padding: vars.inset.panel,
    paddingInlineEnd: 0,
    outline: "none",
  }),
);
export const calendarHeader = style(
  layered({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: vars.gap.inline, marginBottom: vars.gap.message }),
);
export const calendarTitle = style(
  layered({ margin: 0, fontSize: vars.fontSize.titleSmall, fontWeight: vars.fontWeight.bold, lineHeight: oneLine, textAlign: "center" }),
);
export const calendarGrid = style(
  layered({
    // Seven equal columns, each with half a gap on both sides. The outer halves hang over.
    tableLayout: "fixed",
    width: `calc(100% + ${vars.gap.rows})`,
    marginInline: `calc(${vars.gap.rows} / -2)`,
    borderCollapse: "collapse",
    fontVariantNumeric: "tabular-nums",
    color: fg.muted,
    fontSize: vars.fontSize.label,
    fontWeight: vars.fontWeight.regular,
  }),
);
// Browsers make them bold.
globalStyle(`${calendarGrid} th`, layered({ fontWeight: "inherit" }));
// The days fade by themselves. What names them fades with them.
globalStyle(`[data-disabled] ${calendarTitle}, [data-disabled] ${calendarGrid} thead`, layered({ opacity: vars.opacity.disabled }));

// Where the popup has to scroll, the month, its arrows and the names of the days stay. Their background covers the days
// that go under them, with the room around the calendar and the ring of a focused day.
const headerHeight = `calc(${vars.inset.panel} + ${vars.size.controlSm} + ${vars.gap.message})`;
globalStyle(
  `${calendar} ${calendarHeader}`,
  layered({
    position: "sticky",
    top: 0,
    zIndex: 2,
    backgroundColor: bg.default,
    marginBlock: `calc(-1 * ${vars.inset.panel}) 0`,
    paddingBlock: `${vars.inset.panel} ${vars.gap.message}`,
    marginInline: `calc(-1 * ${vars.inset.focusRing})`,
    paddingInline: vars.inset.focusRing,
  }),
);
globalStyle(`${calendar} thead`, layered({ position: "sticky", top: headerHeight, zIndex: 2, backgroundColor: bg.default }));
globalStyle(`${calendar} td`, layered({ scrollMarginTop: `calc(${headerHeight} + 1.5rem)`, scrollMarginBottom: vars.gap.rows }));
export const calendarDay = style(
  layered({
    position: "relative",
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    height: vars.calendar.size,
    // Above the first week too, or a hovered day would touch the names of the days.
    marginTop: vars.gap.rows,
    marginInline: `calc(${vars.gap.rows} / 2)`,
    border: "1px solid transparent",
    borderRadius: vars.radius.control,
    color: fg.default,
    cursor: "pointer",
    outline: "none",
    selectors: {
      "&[data-today]": { color: fg.accent, fontWeight: vars.fontWeight.bold },
      // A dot, so it never touches the box of the picked day above it.
      "&[data-today]::after": {
        content: '""',
        position: "absolute",
        bottom: 3,
        width: 4,
        height: 4,
        borderRadius: vars.radius.round,
        backgroundColor: "currentColor",
      },
      "&[data-hovered]": { backgroundColor: bg.ghostHovered },
      "&[data-pressed]": { backgroundColor: bg.ghostPressed },
      "&[data-today][data-pressed]": { color: fg.accentPressed },
      "&[data-selected], &[data-picked]": { backgroundColor: bg.accent, color: fg.onAccent, fontWeight: vars.fontWeight.bold },
      "&:is([data-selected], [data-picked])[data-hovered]": { backgroundColor: bg.accentHovered, color: fg.onAccent },
      "&:is([data-selected], [data-picked])[data-pressed]": { backgroundColor: bg.accentPressed, color: fg.onAccent },
      "[data-readonly] &": { cursor: "default" },
      "[data-readonly] &[data-hovered], [data-readonly] &[data-pressed]": { backgroundColor: "transparent" },
      "[data-readonly] &[data-selected]": { backgroundColor: bg.neutralStrong, color: fg.default },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 1, zIndex: 1 },
      "&[data-disabled], &[data-unavailable]": { opacity: vars.opacity.disabled, cursor: "not-allowed" },
      // Days of the months around this one.
      "&[data-outside-month]": { visibility: "hidden" },
    },
  }),
);

/** Months side by side. */
export const calendarMonths = style(layered({ display: "flex", gap: vars.gap.content }));
globalStyle(`${calendarMonths} > *`, layered({ flex: 1, minWidth: 0 }));
const withTwo = `:has(${calendarMonths} > :nth-child(2))`;
globalStyle(`${calendarPopup}${withTwo}`, layered({ width: `calc(${twoMonths} + ${around})` }));
globalStyle(`:is(${calendar}, ${calendarBox})${withTwo}`, layered({ width: `calc${twoMonths}` }));
/** As wide as the button in the other month, so both titles are centered. */
export const calendarSpacer = style(layered({ flex: "none", width: vars.size.controlSm }));
/** Added to a day. The first and last are solid, with a band between them that rounds off where a week ends. */
export const calendarRangeDay = style(
  layered({
    selectors: {
      "&[data-inside]": { borderRadius: 0, backgroundColor: bg.selected, color: fg.default, fontWeight: vars.fontWeight.regular },
      // The band goes on across the space between two days.
      "td + td > &[data-inside]::before, td + td > &[data-end]:not([data-start])::before": {
        content: '""',
        position: "absolute",
        insetBlock: -1,
        insetInlineStart: `calc(-1px - ${vars.gap.rows})`,
        width: vars.gap.rows,
        backgroundColor: bg.selected,
      },
      "td:has(> [data-outside-month]) + td > &::before": { display: "none" },
      "&[data-inside][data-hovered]": { backgroundColor: bg.selectedHovered, color: fg.default },
      "&[data-inside][data-pressed]": { backgroundColor: bg.selectedPressed, color: fg.default },
      "&[data-start], &[data-end]": { backgroundColor: bg.accent, color: fg.onAccent, fontWeight: vars.fontWeight.bold },
      "[data-readonly] &[data-inside]": { backgroundColor: bg.neutral },
      "[data-readonly] &[data-inside]::before, [data-readonly] &[data-end]::before": { backgroundColor: bg.neutral },
      "[data-readonly] &[data-start], [data-readonly] &[data-end]": { backgroundColor: bg.neutralStrong, color: fg.default },
      "&[data-start]:not([data-end])": { borderStartEndRadius: 0, borderEndEndRadius: 0 },
      "&[data-end]:not([data-start])": { borderStartStartRadius: 0, borderEndStartRadius: 0 },
      "td:first-child > &[data-inside], td:first-child > &[data-end]": {
        borderStartStartRadius: vars.radius.control,
        borderEndStartRadius: vars.radius.control,
      },
      "td:last-child > &[data-inside], td:last-child > &[data-start]": { borderStartEndRadius: vars.radius.control, borderEndEndRadius: vars.radius.control },
    },
  }),
);
