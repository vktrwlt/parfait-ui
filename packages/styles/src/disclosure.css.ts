import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { besideText, eases, layered, oneLine, turnsOver } from "./layered.js";

const { border, fg } = vars;
const still = { "(prefers-reduced-motion: reduce)": { transition: "none" } };

export const disclosure = style(layered({ minWidth: 0 }));
/** Lines between, and at the top and bottom. */
export const disclosureGroup = style(layered({ borderBottom: `1px solid ${border.default}` }));
globalStyle(`${disclosureGroup} > *`, layered({ borderTop: `1px solid ${border.default}` }));
export const disclosureHeading = style(layered({ margin: 0, fontFamily: vars.font.body, fontSize: vars.fontSize.titleSmall }));
export const disclosureTrigger = style(
  layered({
    boxSizing: "border-box",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: vars.gap.message,
    width: "100%",
    margin: 0,
    paddingBlock: vars.inset.rowY,
    paddingInline: 0,
    border: 0,
    borderRadius: vars.radius.item,
    backgroundColor: "transparent",
    color: fg.default,
    fontFamily: "inherit",
    fontSize: vars.fontSize.titleSmall,
    fontWeight: vars.fontWeight.bold,
    lineHeight: vars.lineHeight.text,
    textAlign: "start",
    overflowWrap: "anywhere",
    cursor: "pointer",
    outline: "none",
    selectors: {
      "&[data-hovered]": { color: fg.accent },
      "&[data-pressed]": { color: fg.accentPressed },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 2 },
      "&[data-disabled]": { opacity: vars.opacity.disabled, cursor: "not-allowed" },
    },
  }),
);
export const disclosureChevron = style(
  layered({
    flex: "none",
    width: vars.size.icon,
    height: vars.size.icon,
    marginTop: `calc((1lh - ${vars.size.icon}) / 2)`,
    color: fg.muted,
    ...besideText,
    ...turnsOver(),
  }),
);
export const disclosurePanel = style(layered({ lineHeight: vars.lineHeight.text, selectors: { "&:not([hidden])": { paddingBottom: vars.inset.rowY } } }));

export const tabs = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.content, minWidth: 0 }));
/** The line is on what surrounds the tabs, so it doesn't fade with them. */
export const tabRow = style(layered({ position: "relative", minWidth: 0, borderBottom: `1px solid ${border.default}` }));
/** Where tabs fade out before an arrow and the background it gets on hover, and where they are all there again. */
const faded = `calc(${vars.size.controlSm} + ${vars.gap.rows})`;
const clear = `calc(${vars.size.controlSm} + ${vars.gap.content})`;
const fade = (side: "left" | "right") => `linear-gradient(to ${side === "left" ? "right" : "left"}, transparent ${faded}, black ${clear})`;
export const tabList = style(
  layered({
    display: "flex",
    overflowX: "auto",
    scrollbarWidth: "none",
    overscrollBehaviorX: "contain",
    scrollPaddingInline: clear,
    // A mask, unlike a gradient in the page's color, fits any background.
    selectors: {
      "[data-more-left] > &": { maskImage: fade("left") },
      "[data-more-right] > &": { maskImage: fade("right") },
      "[data-more-left][data-more-right] > &": { maskImage: `${fade("left")}, ${fade("right")}`, maskComposite: "intersect" },
    },
  }),
);
export const tabScroll = style(
  layered({
    position: "absolute",
    insetBlock: 0,
    display: "flex",
    alignItems: "center",
    selectors: { "&[data-side=left]": { left: 0 }, "&[data-side=right]": { right: 0 } },
  }),
);
export const tab = style(
  layered({
    position: "relative",
    boxSizing: "border-box",
    flex: "none",
    display: "flex",
    alignItems: "center",
    gap: vars.gap.inline,
    minHeight: vars.size.controlMd,
    paddingInline: vars.tabs.padding,
    borderRadius: vars.radius.item,
    color: fg.muted,
    fontWeight: vars.fontWeight.bold,
    lineHeight: oneLine,
    whiteSpace: "nowrap",
    textDecoration: "none",
    cursor: "pointer",
    outline: "none",
    transition: eases("state", "color"),
    "@media": still,
    selectors: {
      "&[data-hovered]": { color: fg.default },
      "&[data-pressed]": { color: fg.accent },
      "&[data-selected]": { color: fg.accent },
      "&[data-selected][data-hovered]": { color: fg.accentHovered },
      "&[data-selected][data-pressed]": { color: fg.accentPressed },
      // A border, so Windows high contrast mode draws it too.
      "&[data-selected]::after": { content: '""', position: "absolute", insetInline: 0, bottom: 0, borderBottom: "2px solid currentColor" },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: -2 },
      "&[data-disabled]": { opacity: vars.opacity.disabled, cursor: "not-allowed" },
    },
  }),
);
export const tabPanel = style(
  layered({
    lineHeight: vars.lineHeight.text,
    borderRadius: vars.radius.item,
    outline: "none",
    selectors: { "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 4 } },
  }),
);
