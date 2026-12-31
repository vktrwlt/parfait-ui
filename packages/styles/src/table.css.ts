import { style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { eases, layered, onFill, onGrid, onSurface } from "./layered.js";

const { bg, border, fg } = vars;

/** For screen readers only. */
export const visuallyHidden = style(layered({ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" }));

/** Scrolls sideways when the table is wider than its space. */
export const tableScroller = style(
  layered({
    boxSizing: "border-box",
    // Keeps the hidden texts inside the scrolling area.
    position: "relative",
    overflowX: "auto",
    border: `1px solid ${border.default}`,
    borderRadius: vars.radius.surface,
    backgroundColor: bg.default,
    color: fg.default,
    boxShadow: vars.shadow.sm,
    ...onSurface,
    outline: "none",
    selectors: { "&:focus-visible": { outline: `2px solid ${border.focus}`, outlineOffset: 2 } },
  }),
);

export const table = style(layered({ width: "100%", borderCollapse: "collapse", lineHeight: vars.lineHeight.text }));
export const tableHeader = style(layered({ backgroundColor: vars.table.bgHeader, borderBottom: `1px solid ${border.default}` }));

/**
 * Fills the row under the pointer, to follow it across. Quieter than what stands in it, such as a neutral badge.
 * Not on touch, where it would stay after a tap, and not a row that only says there is nothing.
 */
export const tableRow = style(
  layered({
    transition: eases("state", "background-color"),
    "@media": {
      "(prefers-reduced-motion: reduce)": { transition: "none" },
      "(hover: hover)": {
        selectors: {
          "tbody > &:hover:not([data-empty])": { backgroundColor: vars.table.bgRowHovered },
          "tbody > &[data-selected]:hover": { backgroundColor: vars.table.bgRowSelectedHovered },
        },
      },
    },
    // Grey, so a badge of any color stands out on it, in every brand. The checkbox has the accent.
    selectors: { "&[data-selected]": { backgroundColor: vars.table.bgRowSelected } },
  }),
);

export const tableCell = recipe({
  base: layered({
    paddingBlock: vars.inset.cellY,
    paddingInline: vars.inset.cell,
    // Text beside a button in the next cell sits on the same line.
    verticalAlign: "baseline",
    fontWeight: "inherit",
    selectors: {
      "tbody tr:not(:last-child) > &": { borderBottom: `1px solid ${border.default}` },
      "[data-selected] > &": onFill,
    },
    // Under the pointer a ticked row is a step darker, and so are its links, or they would be hard to read.
    "@media": { "(hover: hover)": { selectors: { "[data-selected]:hover > &": { vars: { [fg.accent]: fg.accentHovered } } } } },
  }),
  variants: {
    kind: {
      column: layered({
        paddingBlock: vars.table.paddingHeaderY,
        color: fg.muted,
        fontSize: vars.fontSize.label,
        lineHeight: onGrid(vars.lineHeight.text),
        fontWeight: vars.fontWeight.bold,
        whiteSpace: "nowrap",
      }),
      rowHeader: layered({ fontWeight: vars.fontWeight.bold }),
      cell: {},
    },
    align: {
      start: layered({ textAlign: "start" }),
      center: layered({ textAlign: "center" }),
      end: layered({ textAlign: "end", fontVariantNumeric: "tabular-nums" }),
    },
  },
  defaultVariants: { kind: "cell", align: "start" },
});
export type TableCellVariants = NonNullable<RecipeVariants<typeof tableCell>>;
