import { globalStyle, style, type StyleRule } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { besideText, layered, onGrid } from "./layered.js";
import { onPhone } from "./screens.js";

const { bg, border, fg } = vars;

// --- DataTable
/** Gets the focus only when nothing in it can. */
export const dataTableFrame = style(layered({ outline: "none" }));
export const dataTable = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.message, minWidth: 0 }));
export const dataTableBar = style(layered({ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: vars.gap.inline }));
export const dataTableSearch = style(layered({ flex: `0 1 ${vars.width.xs}`, "@media": { [onPhone]: { flex: "1 1 100%" } } }));
export const dataTableActions = style(layered({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: vars.gap.inline, marginInlineStart: "auto" }));
export const dataTableStatus = style(
  layered({ color: fg.muted, fontSize: vars.fontSize.label, lineHeight: onGrid(vars.lineHeight.text), fontVariantNumeric: "tabular-nums", outline: "none" }),
);
/** Under the titles when a search finds nothing. Stays in view while a wide table scrolls sideways, and a long search wraps. */
export const dataTableNoMatches = style(layered({ position: "sticky", insetInlineStart: 0, overflowWrap: "anywhere" }));
export const dataTableSort = style(
  layered({
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: vars.gap.title,
    padding: 0,
    border: 0,
    borderRadius: vars.radius.mark,
    backgroundColor: "transparent",
    color: "inherit",
    font: "inherit",
    cursor: "pointer",
    outline: "none",
    selectors: {
      // Can be pressed over the whole height of the row, not only on the words.
      "&::after": { content: '""', position: "absolute", insetInline: `calc(-1 * ${vars.gap.title})`, insetBlock: `calc(-1 * ${vars.table.paddingHeaderY})` },
      "&[data-hovered]": { color: fg.default },
      "&[data-pressed]": { color: fg.accent },
      "[aria-sort] > &": { color: fg.default },
      "[aria-sort] > &[data-hovered]": { color: fg.accent },
      "[aria-sort] > &[data-pressed]": { color: fg.accentPressed },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: 2 },
    },
  }),
);
globalStyle(`${dataTableSort} > svg`, layered(besideText));
/** The checkbox sits level with the text of its row. */
export const dataTableCheck = style(layered({ display: "inline-flex", verticalAlign: "top", fontSize: "inherit", lineHeight: "inherit" }));
globalStyle(`${dataTableCheck} > [data-slot=checkbox-button]`, layered({ fontSize: "inherit", lineHeight: "inherit" }));

/*
 * On a phone each row is a block: its checkbox, its name and its buttons on the first line, and a line for each value
 * under them, after the title of its column. The titles that sort stay in a row on top.
 */
const phone = (rule: StyleRule) => layered({ "@media": { [onPhone]: rule } });
export const dataTableTable = style(phone({ display: "block" }));
const head = `${dataTableTable} > thead`;
const row = `${dataTableTable} > tbody > tr`;
globalStyle(`${head}, ${dataTableTable} > tbody`, phone({ display: "block" }));
globalStyle(`${head} > tr, ${row}`, phone({ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: vars.gap.inline, paddingInline: vars.inset.cell }));
globalStyle(`${head} > tr`, phone({ columnGap: vars.gap.content, paddingBlock: vars.table.paddingHeaderY }));
globalStyle(`${head} > tr > th`, phone({ padding: 0 }));
// Only read aloud: a title that sorts nothing. It stands beside each value anyway.
globalStyle(
  `${head}:not(:has(button, input)), ${head} > tr > th:not(:has(button, input))`,
  phone({ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }),
);
globalStyle(row, phone({ rowGap: vars.gap.title, paddingBlock: vars.inset.cellY }));
globalStyle(`${row}:not(:last-child)`, phone({ borderBottom: `1px solid ${border.default}` }));
// As exact as the line that a table draws under each cell, which it takes away.
globalStyle(`${row}:nth-child(n) > :is(td, th)`, phone({ order: 3, flex: "0 0 100%", boxSizing: "border-box", minWidth: 0, padding: 0, borderBottom: 0 }));
globalStyle(`${row}:nth-child(n) > [data-place=tick]`, phone({ order: 0, flex: "none" }));
globalStyle(`${row}:nth-child(n) > [data-place=name]`, phone({ order: 1, flex: "1 1 30%", textAlign: "start" }));
globalStyle(`${row}:nth-child(n) > [data-place=buttons]`, phone({ order: 2, flex: "none", marginInlineStart: "auto" }));
globalStyle(`${row} > [data-title]`, phone({ display: "flex", alignItems: "baseline", gap: vars.gap.inline, textAlign: "start" }));
globalStyle(
  `${row} > [data-title]::before`,
  phone({
    // Not read aloud here: screen readers already say the title of the column.
    content: ["attr(data-title)", 'attr(data-title) / ""'],
    flex: "0 0 35%",
    color: fg.muted,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    overflowWrap: "anywhere",
  }),
);
// They can stand in two rows on a phone, so they reach only halfway to the next one.
globalStyle(`${dataTableTable} ${dataTableSort}::after`, phone({ insetBlock: `calc(${vars.gap.inline} / -2)` }));
// While they load, these have nothing in them that gives them a width.
globalStyle(`${row}[data-empty] > :is([data-place=tick], [data-place=buttons])`, phone({ width: vars.size.mark }));
/** Holds what a cell shows together, beside its title. In a table it does nothing. */
export const dataTableValue = style(
  layered({ display: "contents", "@media": { [onPhone]: { display: "block", flex: 1, minWidth: 0, overflowWrap: "anywhere" } } }),
);

// --- CodeBlock
export const codeBlock = recipe({
  base: layered({
    minWidth: 0,
    margin: 0,
    overflow: "hidden",
    border: `1px solid ${border.default}`,
    borderRadius: vars.radius.control,
    backgroundColor: bg.subtle,
    color: fg.default,
  }),
  variants: { tone: { neutral: {}, danger: layered({ borderColor: border.dangerSubtle, backgroundColor: bg.dangerSubtle }) } },
  defaultVariants: { tone: "neutral" },
});
export type CodeBlockVariants = NonNullable<RecipeVariants<typeof codeBlock>>;
// Puts the middle of the button on the first line of code. With a header it stands as far from the edge.
const copyRoom = `calc(${vars.inset.message} + (1lh - ${vars.size.controlSm}) / 2)`;
export const codeHeader = style(
  layered({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: vars.gap.inline,
    paddingBlock: vars.inset.popup,
    paddingInlineStart: vars.inset.message,
    paddingInlineEnd: copyRoom,
    borderBottom: `1px solid ${border.default}`,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    fontWeight: vars.fontWeight.bold,
  }),
);
export const codeScroller = style(
  layered({
    position: "relative",
    overflow: "auto",
    maxHeight: 480,
    borderRadius: "inherit",
    outline: "none",
    selectors: { "&:focus-visible": { outline: `2px solid ${border.focus}`, outlineOffset: -2 } },
  }),
);
/** Code always reads left to right, whatever the page does. */
export const codeText = style(
  layered({
    boxSizing: "border-box",
    width: "max-content",
    minWidth: "100%",
    margin: 0,
    paddingBlock: vars.inset.message,
    counterReset: "line",
    direction: "ltr",
    textAlign: "left",
    fontFamily: vars.font.mono,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    whiteSpace: "pre",
    tabSize: 2,
    selectors: { "&[data-wrap]": { width: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere" } },
  }),
);
/** Over the corner, when there is no header. */
export const codeCopy = style(
  layered({
    position: "absolute",
    top: 0,
    right: 0,
    zIndex: 1,
    padding: copyRoom,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    borderRadius: vars.radius.control,
    backgroundColor: "inherit",
  }),
);
export const codeLine = style(
  layered({
    display: "block",
    minHeight: "1lh",
    paddingInline: vars.inset.message,
    selectors: {
      // Room for the copy button, so no text ends under it.
      [`${codeCopy} + * &`]: { paddingInlineEnd: `calc(${vars.size.controlSm} + 2 * ${copyRoom})` },
      "[data-numbered] > &": { counterIncrement: "line", paddingInlineStart: `calc(${vars.inset.message} + 4ch)`, textIndent: "-4ch" },
      // Drawn by the styles, so copying leaves them out.
      "[data-numbered] > &::before": {
        content: "counter(line)",
        display: "inline-block",
        width: "3ch",
        marginInlineEnd: "1ch",
        color: fg.muted,
        textAlign: "right",
        textIndent: 0,
      },
      "&[data-kind=highlighted]": { backgroundColor: bg.accentSubtle, boxShadow: "none" },
      "&[data-kind=added]": { backgroundColor: bg.successSubtle },
      "&[data-kind=removed]": { backgroundColor: bg.dangerSubtle },
    },
  }),
);
/** Passes the background on, so code scrolls under the copy button instead of through it. */
export const codeFrame = style(layered({ position: "relative", backgroundColor: "inherit" }));
