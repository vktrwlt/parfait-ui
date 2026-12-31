import { createVar, globalStyle, keyframes, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { besideText, eases, layered, oneLine, onTint, turnsOver } from "./layered.js";

const bg = createVar();
const bgHover = createVar();
const bgPressed = createVar();
const fg = createVar();
const edge = createVar();

/** Color variants only fill in variables; the base below does the drawing. */
const colors = (rest: string, hover: string, pressed: string, text: string) =>
  layered({ vars: { [bg]: rest, [bgHover]: hover, [bgPressed]: pressed, [fg]: text } });

export const button = recipe({
  base: layered({
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    margin: 0,
    vars: { [edge]: "transparent" },
    // Usually transparent, but Windows high contrast mode draws it.
    border: `1px solid ${edge}`,
    borderRadius: vars.button.radius,
    backgroundColor: bg,
    color: fg,
    fontFamily: "inherit",
    fontWeight: vars.fontWeight.bold,
    lineHeight: oneLine,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outline: "none",
    transition: eases("state", "background-color", "border-color"),
    selectors: {
      "&[data-hovered]": { backgroundColor: bgHover },
      "&[data-pressed]": { backgroundColor: bgPressed },
      "&[data-focus-visible]": { outline: `2px solid ${vars.border.focus}`, outlineOffset: 2 },
      "&[data-disabled]": { opacity: vars.opacity.disabled, cursor: "not-allowed" },
      // It can't be pressed until it is done.
      "&[data-pending]": { backgroundColor: bg, cursor: "progress" },
    },
    "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
  }),
  variants: {
    appearance: {
      primary: colors(vars.button.bgPrimary, vars.button.bgPrimaryHovered, vars.button.bgPrimaryPressed, vars.button.fgPrimary),
      secondary: layered({
        vars: {
          [bg]: vars.bg.control,
          [bgHover]: vars.bg.controlHovered,
          [bgPressed]: vars.bg.controlPressed,
          [fg]: vars.fg.default,
          [edge]: vars.border.strong,
        },
        boxShadow: vars.shadow.sm,
      }),
      ghost: colors("transparent", vars.bg.ghostHovered, vars.bg.ghostPressed, vars.fg.default),
      danger: [
        colors(vars.button.bgDanger, vars.button.bgDangerHovered, vars.button.bgDangerPressed, vars.button.fgDanger),
        layered({
          vars: { [edge]: vars.button.borderDanger },
          selectors: {
            "&[data-hovered]": { vars: { [edge]: vars.button.borderDangerHovered } },
            "&[data-pressed]": { vars: { [edge]: vars.button.borderDangerPressed, [fg]: vars.button.fgDangerPressed } },
            "&[data-pending]": { vars: { [edge]: vars.button.borderDanger, [fg]: vars.button.fgDanger } },
          },
        }),
      ],
    },
    /** As wide as it is tall. */
    isIconOnly: { true: {} },
    size: {
      sm: layered({ minHeight: vars.size.controlSm, paddingInline: vars.inset.controlSm, fontSize: vars.fontSize.label }),
      md: layered({ minHeight: vars.size.controlMd, paddingInline: vars.inset.controlMd, fontSize: vars.fontSize.body }),
      lg: layered({ minHeight: vars.size.controlLg, paddingInline: vars.inset.controlLg, fontSize: vars.fontSize.title }),
    },
  },
  compoundVariants: (["sm", "md", "lg"] as const).map((size) => ({
    variants: { isIconOnly: true, size },
    style: layered({ paddingInline: 0, width: vars.size[({ sm: "controlSm", md: "controlMd", lg: "controlLg" } as const)[size]] }),
  })),
  defaultVariants: { appearance: "primary", size: "md" },
});

export type ButtonVariants = NonNullable<RecipeVariants<typeof button>>;

export const buttonLabel = style(
  layered({
    display: "inline-flex",
    alignItems: "center",
    gap: vars.gap.inline,
    // Invisible rather than removed, so the button keeps its width and its name.
    selectors: {
      "[data-pending] > &": { opacity: 0 },
      // A count in a quiet button. The button fills with the grey of a neutral badge, which would melt into it.
      ":is([data-appearance=secondary], [data-appearance=ghost]) > &": { vars: { [vars.bg.neutral]: vars.bg.neutralStrong } },
      ":is([data-appearance=secondary], [data-appearance=ghost])[data-pressed] > &": { vars: { [vars.bg.neutral]: vars.bg.neutralStrongPressed } },
      // One that stays pressed.
      "[data-appearance][data-selected] > &": onTint,
    },
  }),
);
// Long text doesn't squeeze it.
globalStyle(`${buttonLabel} > svg`, layered({ flex: "none" }));

/**
 * For letters or words alone in a shape, such as a button, a tab, a badge or an avatar. Centers them by the height of their
 * capitals, without the room a line keeps for the tail of a "g".
 */
export const centeredText = style(layered({ display: "block", textBox: "trim-both cap alphabetic" }));
globalStyle(`svg:has(+ ${centeredText}), ${centeredText} + svg`, layered(besideText));

/** Ends a button that opens a menu, and turns over while the menu is open. */
export const buttonArrow = style(
  layered({
    width: "1em",
    height: "1em",
    // Its own button, not a table row around it that is open.
    ...turnsOver("[aria-expanded=true] > * > &"),
  }),
);

const spin = keyframes({ to: { transform: "rotate(360deg)" } });

export const buttonSpinner = style(
  layered({
    position: "absolute",
    inset: 0,
    margin: "auto",
    boxSizing: "border-box",
    width: "1.1em",
    height: "1.1em",
    border: "2px solid currentColor",
    borderTopColor: "transparent",
    borderRadius: vars.radius.round,
    animation: `${spin} 800ms linear infinite`,
    "@media": { "(prefers-reduced-motion: reduce)": { animationDuration: "3s" } },
  }),
);
