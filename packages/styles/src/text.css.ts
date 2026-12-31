import { style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { layered, onGrid } from "./layered.js";

const { border, fg, font, fontSize, fontWeight, letterSpacing, lineHeight } = vars;
const closer = (times: string) => `calc(${times} * 1em)`;

const color = {
  default: layered({ color: fg.default }),
  muted: layered({ color: fg.muted }),
  accent: layered({ color: fg.accent }),
  danger: layered({ color: fg.danger }),
  success: layered({ color: fg.success }),
  warning: layered({ color: fg.warning }),
  info: layered({ color: fg.info }),
};
const align = {
  start: layered({ textAlign: "start" }),
  center: layered({ textAlign: "center" }),
  end: layered({ textAlign: "end" }),
};
const truncate = {
  true: layered({ display: "block", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }),
};

/** The size on a wide screen, down to 0.7 of it on a phone. Only for marketing titles: in an app, a title keeps its size. */
const fluid = (size: string) => `clamp(calc(${size} * 0.7), calc(${size} * 0.45 + 3.5vw), ${size})`;
const display = (size: string) => layered({ fontSize: fluid(size), lineHeight: onGrid(lineHeight.display), letterSpacing: closer(letterSpacing.display) });

export const text = recipe({
  base: layered({ margin: 0, lineHeight: onGrid(lineHeight.text), overflowWrap: "break-word" }),
  variants: {
    size: {
      label: layered({ fontSize: fontSize.label }),
      body: layered({ fontSize: fontSize.body }),
      bodyLarge: layered({ fontSize: fontSize.bodyLarge }),
      headline: layered({ fontSize: fontSize.headline, lineHeight: onGrid(lineHeight.heading) }),
    },
    weight: { regular: layered({ fontWeight: fontWeight.regular }), bold: layered({ fontWeight: fontWeight.bold }) },
    color,
    align,
    truncate,
  },
});
export type TextVariants = NonNullable<RecipeVariants<typeof text>>;

export const heading = recipe({
  base: layered({
    margin: 0,
    fontFamily: font.heading,
    fontWeight: fontWeight.heading,
    lineHeight: onGrid(lineHeight.heading),
    overflowWrap: "break-word",
    textWrap: "balance",
  }),
  variants: {
    size: {
      label: layered({ fontSize: fontSize.label, lineHeight: onGrid(lineHeight.text) }),
      titleSmall: layered({ fontSize: fontSize.titleSmall }),
      title: layered({ fontSize: fontSize.title, letterSpacing: closer(letterSpacing.title) }),
      titleLarge: layered({ fontSize: fontSize.titleLarge, letterSpacing: closer(letterSpacing.titleLarge) }),
      headline: layered({ fontSize: fontSize.headline, letterSpacing: closer(letterSpacing.headline) }),
      displaySmall: display(fontSize.displaySmall),
      display: display(fontSize.display),
      displayLarge: display(fontSize.displayLarge),
    },
    align,
    truncate,
  },
});
export type HeadingVariants = NonNullable<RecipeVariants<typeof heading>>;

export const link = style(
  layered({
    color: fg.accent,
    textDecorationLine: "underline",
    textDecorationThickness: "1px",
    textUnderlineOffset: "0.2em",
    borderRadius: vars.radius.mark,
    outline: "none",
    cursor: "pointer",
    selectors: {
      "&[data-hovered]": { color: fg.accentHovered, textDecorationThickness: "2px" },
      "&[data-pressed]": { color: fg.accentPressed, textDecorationThickness: "2px" },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 2 },
      "&[data-current]": { color: "inherit", textDecorationLine: "none", fontWeight: fontWeight.bold },
      "&[data-disabled]": { opacity: vars.opacity.disabled, cursor: "not-allowed" },
    },
  }),
);
