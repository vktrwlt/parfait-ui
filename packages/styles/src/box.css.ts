import { globalStyle, style } from "@vanilla-extract/css";
import { createSprinkles, defineProperties } from "@vanilla-extract/sprinkles";
import { vars } from "@parfait-ui/tokens";
import { utilities } from "./layers.css.js";
import { layered, onFill, onSurface, onTint } from "./layered.js";
import { media } from "./screens.js";

/** By name, a gap follows the density. By number, it doesn't. */
const { gap, space } = vars;
const gaps = {
  ...space,
  title: gap.title,
  heading: gap.heading,
  inline: gap.inline,
  choices: gap.choices,
  paragraphs: gap.paragraphs,
  display: gap.display,
  // Half on a phone, where a full one would be most of the screen.
  chapter: `clamp(calc(${gap.chapter} / 2), 12vw, ${gap.chapter})`,
  content: gap.content,
  subsection: gap.subsection,
  fields: gap.fields,
  section: gap.section,
};
const line = Object.fromEntries(Object.entries(vars.border).map(([name, color]) => [name, `1px solid ${color}`])) as Record<keyof typeof vars.border, string>;
const equal = (n: number) => `repeat(${n}, minmax(0, 1fr))`;

/** Can differ by screen width. */
const responsive = defineProperties({
  "@layer": utilities,
  conditions: {
    base: {},
    sm: { "@media": media.sm },
    md: { "@media": media.md },
    lg: { "@media": media.lg },
  },
  defaultCondition: "base",
  properties: {
    display: ["none", "block", "flex", "grid"],
    flexDirection: ["row", "column"],
    gridTemplateColumns: { 1: equal(1), 2: equal(2), 3: equal(3), 4: equal(4), 5: equal(5), 6: equal(6) },
    gap: gaps,
    alignItems: { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline" },
    justifyContent: { start: "flex-start", center: "center", end: "flex-end", between: "space-between" },
    paddingTop: space,
    paddingBottom: space,
    paddingLeft: space,
    paddingRight: space,
  },
  shorthands: {
    direction: ["flexDirection"],
    columns: ["gridTemplateColumns"],
    align: ["alignItems"],
    justify: ["justifyContent"],
    padding: ["paddingTop", "paddingBottom", "paddingLeft", "paddingRight"],
    paddingX: ["paddingLeft", "paddingRight"],
    paddingY: ["paddingTop", "paddingBottom"],
  },
});

const fixed = defineProperties({
  "@layer": utilities,
  properties: {
    backgroundColor: vars.bg,
    color: vars.fg,
    border: line,
    borderRadius: vars.radius,
    boxShadow: vars.shadow,
    flexWrap: { true: "wrap" },
    flexGrow: { true: { flexGrow: 1, flexBasis: 0, minWidth: 0 } },
    marginInline: { true: { width: "100%", marginInline: "auto" } },
    maxWidth: vars.width,
  },
  shorthands: {
    bg: ["backgroundColor"],
    radius: ["borderRadius"],
    shadow: ["boxShadow"],
    wrap: ["flexWrap"],
    grow: ["flexGrow"],
    center: ["marginInline"],
  },
});

/** Turns style props into classes. */
export const sprinkles = createSprinkles(responsive, fixed);

// A badge or a quiet button in a filled box still shows. By the class itself: here, `sprinkles()` would make a new one.
const filled = (...names: (keyof typeof vars.bg)[]) => `:is(${names.map((name) => `.${fixed.styles.backgroundColor.values[name].defaultClass}`).join(", ")})`;
globalStyle(filled("default", "page", "subtle", "control"), { "@layer": { [utilities]: onSurface } });
globalStyle(`${filled("neutral")} > *`, { "@layer": { [utilities]: onFill } });
globalStyle(filled("accentSubtle", "selected"), { "@layer": { [utilities]: onTint } });

export const box = style(layered({ boxSizing: "border-box", margin: 0, padding: 0, listStyle: "none" }));
/** For a box whose edge gets a color in some state. It is there from the start, or the content would move. Here, so that the edge of a card comes after it. */
export const boxEdge = style(layered({ border: "1px solid transparent" }));
