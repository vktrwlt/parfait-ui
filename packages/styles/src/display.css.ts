import { createVar, fallbackVar, globalStyle, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { centeredText } from "./button.css.js";
import { layered, onGrid, oneLine } from "./layered.js";
import { fillOnTint } from "./layers.css.js";

const { bg, border, fg } = vars;

/** The same sizes as buttons, so they line up in a row. */
const square = (size: string) => layered({ width: size, height: size });
export const avatar = recipe({
  base: layered({
    boxSizing: "border-box",
    flex: "none",
    display: "inline-grid",
    placeItems: "center",
    overflow: "hidden",
    borderRadius: vars.radius.round,
    backgroundColor: fallbackVar(fillOnTint, bg.accentSubtle),
    color: fg.accent,
    fontSize: vars.fontSize.label,
    fontWeight: vars.fontWeight.bold,
    lineHeight: oneLine,
    verticalAlign: "middle",
    userSelect: "none",
  }),
  variants: {
    size: {
      sm: square(vars.size.controlSm),
      md: square(vars.size.controlMd),
      lg: [square(vars.size.controlLg), layered({ fontSize: vars.fontSize.title })],
    },
  },
  defaultVariants: { size: "md" },
});
export type AvatarVariants = NonNullable<RecipeVariants<typeof avatar>>;
export const avatarImage = style(layered({ display: "block", width: "100%", height: "100%", objectFit: "cover" }));

/** The height of a face in a group. */
const face = createVar();
const text = createVar();
const overlap = `calc(${face} / 10)`;
/** Cuts the next face, and 2px around it, out of this one. Unlike a ring in the page's color, it fits any background. */
const cutOut = (side: "left" | "right") => {
  const middle = `calc(${face} * 1.5 - ${overlap})`;
  const at = side === "left" ? middle : `calc(100% - ${middle})`;
  return `radial-gradient(circle at ${at} 50%, transparent calc(${face} / 2 + 1.5px), black calc(${face} / 2 + 2px))`;
};

export const avatarGroup = recipe({
  base: layered({ display: "inline-flex", verticalAlign: "middle" }),
  variants: {
    size: {
      // Smaller letters, so wide ones such as "MW" stay clear of the next face.
      sm: layered({ vars: { [face]: vars.size.controlSm, [text]: `calc(${vars.fontSize.label} * 0.86)` } }),
      md: layered({ vars: { [face]: vars.size.controlMd, [text]: vars.fontSize.label } }),
      lg: layered({ vars: { [face]: vars.size.controlLg, [text]: vars.fontSize.title } }),
    },
  },
  defaultVariants: { size: "md" },
});
export type AvatarGroupVariants = NonNullable<RecipeVariants<typeof avatarGroup>>;

/** Counts the faces that aren't shown. As high as a face, and wider for a long number. */
export const avatarMore = style(
  layered({
    boxSizing: "border-box",
    flex: "none",
    display: "inline-grid",
    placeItems: "center",
    minWidth: face,
    height: face,
    paddingInline: vars.gap.title,
    border: `1px solid ${border.default}`,
    borderRadius: vars.radius.round,
    backgroundColor: bg.control,
    color: fg.default,
    fontSize: text,
    fontWeight: vars.fontWeight.bold,
    fontVariantNumeric: "tabular-nums",
    lineHeight: oneLine,
    userSelect: "none",
  }),
);

const faces = `.${avatarGroup.classNames.base.trim().split(" ").at(-1)}`;
globalStyle(`${faces} > * + *`, layered({ marginInlineStart: `calc(-1 * ${overlap})` }));
globalStyle(`${faces} > *`, layered({ fontSize: text }));
// The letters are halfway between the middle of the circle and of what still shows. In either one they look off to a side.
globalStyle(`${faces} > :not(:last-child) > .${centeredText}`, layered({ marginInlineEnd: `calc((${overlap} + 2px) / 2)` }));
globalStyle(`${faces} > :not(:last-child)`, layered({ maskImage: cutOut("left") }));
globalStyle(`${faces} > :not(:last-child):dir(rtl)`, layered({ maskImage: cutOut("right") }));

export const image = recipe({
  // The quiet background holds its place while it loads.
  base: layered({ display: "block", maxWidth: "100%", height: "auto", borderRadius: vars.radius.control, backgroundColor: bg.subtle, color: fg.muted }),
  variants: {
    ratio: {
      square: layered({ width: "100%", aspectRatio: "1" }),
      landscape: layered({ width: "100%", aspectRatio: "4 / 3" }),
      wide: layered({ width: "100%", aspectRatio: "16 / 9" }),
      portrait: layered({ width: "100%", aspectRatio: "3 / 4" }),
    },
    fit: { cover: layered({ objectFit: "cover" }), contain: layered({ objectFit: "contain" }) },
  },
  defaultVariants: { fit: "cover" },
});
export type ImageVariants = NonNullable<RecipeVariants<typeof image>>;

export const separator = style(
  layered({
    flex: "none",
    margin: 0,
    border: 0,
    borderTop: `1px solid ${border.default}`,
    selectors: {
      "&[aria-orientation=vertical]": { alignSelf: "stretch", borderTop: 0, borderInlineStart: `1px solid ${border.default}` },
    },
  }),
);

export const breadcrumbs = style(
  layered({
    display: "flex",
    flexWrap: "wrap",
    gap: vars.gap.inline,
    margin: 0,
    padding: 0,
    listStyle: "none",
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
  }),
);
export const breadcrumb = style(
  layered({
    display: "flex",
    gap: vars.gap.inline,
    // The second value hides the slash from screen readers.
    selectors: { "&:not(:last-child)::after": { content: ['"/"', '"/" / ""'], color: fg.muted } },
  }),
);
export const breadcrumbLink = style(
  layered({
    position: "relative",
    borderRadius: vars.radius.mark,
    color: fg.muted,
    textDecoration: "none",
    outline: "none",
    selectors: {
      "&[href]": { cursor: "pointer" },
      // Can be pressed a little above and below its line, which is only 20px high.
      "&[href]::after": { content: '""', position: "absolute", insetInline: 0, insetBlock: `calc(-1 * ${vars.inset.focusRing})` },
      "&[data-hovered]": { color: fg.default, textDecoration: "underline" },
      "&[data-pressed]": { color: fg.accent, textDecoration: "underline" },
      "&[data-current]": { color: fg.default, fontWeight: vars.fontWeight.bold },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 2 },
    },
  }),
);
