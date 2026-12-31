import type { StyleRule } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { components, fillOnTint } from "./layers.css.js";

/** Puts a component style in the components layer, so an app's own CSS can override it. */
export const layered = (rule: StyleRule): StyleRule => ({ "@layer": { [components]: rule } });

const { bg } = vars;
/**
 * For what stands in something that fills with grey, such as a row that is hovered or ticked. A neutral badge and a quiet
 * button have that same grey, so there they are darker, or they would melt into it.
 */
export const onFill: StyleRule = {
  vars: { [bg.neutral]: bg.neutralStrong, [bg.ghostHovered]: bg.neutralStrong, [bg.ghostPressed]: bg.neutralStrongPressed, [fillOnTint]: "initial" },
};

/**
 * For what stands on a tint of the brand, such as the page you are on. A grey badge turns muddy there, and one of the brand,
 * or an avatar, has that same tint. They take the color of the surface.
 */
export const onTint: StyleRule = { vars: { [fillOnTint]: bg.default } };

/** For what stands on a surface of its own, such as a card. When that is on a tint, its badges keep their own fill. */
export const onSurface: StyleRule = { vars: { [fillOnTint]: "initial" } };

/** A line height in whole steps of 4px, so lines of any size keep one rhythm with the gaps. For text that sets its own size. */
export const onGrid = (times: string) => `round(calc(${times} * 1em), 4px)`;

/** The same for the words of a control, which are one line: the next whole step up, or the tail of a "g" would be cut off. */
export const oneLine = `round(up, calc(${vars.lineHeight.control} * 1em), 4px)`;

/**
 * For an icon or a mark in the middle of a line of text. Most letters are small ones, and their middle is below that of
 * the line, so without this it looks too high.
 */
export const besideText = { translate: "0 1px" } satisfies StyleRule;

/** A change that takes time, such as `eases("state", "color")`. Turn it off for people who ask for less motion. */
export const eases = (change: keyof typeof vars.duration, ...properties: string[]) =>
  properties.map((property) => `${property} ${vars.duration[change]} ${vars.easing.standard}`).join(", ");

/** An arrow that turns over while what it belongs to is open. */
export const turnsOver = (open = "[aria-expanded=true] > &"): StyleRule => ({
  transition: eases("move", "rotate"),
  "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
  selectors: { [open]: { rotate: "180deg" } },
});
