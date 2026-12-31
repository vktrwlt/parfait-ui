import { globalStyle, keyframes, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "@parfait-ui/tokens";
import { button, buttonArrow, buttonLabel, centeredText } from "./button.css.js";
import { dialog } from "./dialog.css.js";
import { fieldTextLift } from "./field.css.js";
import { besideText, eases, layered, oneLine, onFill, onGrid, onSurface, onTint } from "./layered.js";
import { media } from "./screens.js";

const { bg, border, fg } = vars;
const ring = { outline: `2px solid ${border.focus}`, outlineOffset: 2 };
const still = { "(prefers-reduced-motion: reduce)": { transition: "none" } };

// --- Skeleton
const pulse = keyframes({ "50%": { opacity: 0.5 } });
export const skeleton = recipe({
  base: layered({
    display: "block",
    borderRadius: vars.radius.control,
    backgroundColor: bg.neutral,
    // Windows high contrast mode drops backgrounds, but draws this.
    border: "1px solid transparent",
    boxSizing: "border-box",
    animation: `${pulse} 1800ms ease-in-out infinite`,
    "@media": { "(prefers-reduced-motion: reduce)": { animation: "none" } },
  }),
  variants: {
    shape: {
      text: layered({
        height: "0.75lh",
        marginBlock: "0.125lh",
        lineHeight: vars.lineHeight.text,
        borderRadius: vars.radius.mark,
        selectors: { "&:last-child:not(:first-child)": { width: "60%" } },
      }),
      control: layered({ height: vars.size.controlMd }),
      circle: layered({ flex: "none", width: vars.size.controlMd, height: vars.size.controlMd, borderRadius: vars.radius.round }),
      image: layered({ width: "100%", aspectRatio: "16 / 9" }),
    },
  },
  defaultVariants: { shape: "text" },
});
export type SkeletonVariants = NonNullable<RecipeVariants<typeof skeleton>>;
export const skeletonLines = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.title, flex: 1, minWidth: 0 }));

// --- Empty
export const empty = style(
  layered({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: vars.gap.title,
    boxSizing: "border-box",
    width: "100%",
    padding: vars.inset.surface,
    textAlign: "center",
    lineHeight: vars.lineHeight.text,
  }),
);
export const emptyIcon = style(
  layered({
    display: "grid",
    placeItems: "center",
    width: vars.size.controlLg,
    height: vars.size.controlLg,
    marginBottom: vars.gap.message,
    borderRadius: vars.radius.control,
    backgroundColor: bg.neutral,
    color: fg.muted,
    fontSize: vars.fontSize.titleLarge,
  }),
);
export const emptyTitle = style(
  layered({
    margin: 0,
    fontFamily: vars.font.heading,
    fontSize: vars.fontSize.title,
    fontWeight: vars.fontWeight.heading,
    lineHeight: onGrid(vars.lineHeight.heading),
    textWrap: "balance",
  }),
);
export const emptyText = style(layered({ maxWidth: "46ch", color: fg.muted, textWrap: "pretty" }));
export const emptyActions = style(layered({ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: vars.gap.inline, marginTop: vars.gap.content }));

// --- Item
export const item = recipe({
  base: layered({
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: vars.gap.message,
    boxSizing: "border-box",
    minWidth: 0,
    margin: 0,
    listStyle: "none",
    lineHeight: vars.lineHeight.text,
  }),
  variants: {
    appearance: {
      // Square, or a line between two would curve at its ends.
      plain: {},
      outline: layered({
        padding: vars.inset.message,
        border: `1px solid ${border.default}`,
        borderRadius: vars.radius.surface,
        backgroundColor: bg.default,
        ...onSurface,
      }),
    },
    // Pressable: a quiet fill, with room around the text for it.
    isAction: {
      true: layered({
        paddingBlock: vars.inset.cellY,
        paddingInline: vars.inset.cell,
        transition: eases("state", "background-color"),
        "@media": still,
        // The link's own state: over a button beside it, the item itself wouldn't be pressed.
        selectors: {
          "&:has([data-item-link][data-hovered])": { backgroundColor: bg.ghostHovered },
          "&:has([data-item-link][data-pressed])": { backgroundColor: bg.ghostPressed },
          "&:has([data-item-link][data-focus-visible])": ring,
        },
      }),
    },
  },
  compoundVariants: [{ variants: { appearance: "plain", isAction: true }, style: layered({ borderRadius: vars.radius.control }) }],
  defaultVariants: { appearance: "plain" },
});
globalStyle(`${item.classNames.base}:has([data-item-link]:is([data-hovered], [data-pressed])) > *`, layered(onFill));
export type ItemVariants = NonNullable<RecipeVariants<typeof item>>;
/** A picture stands beside the whole item, an icon beside its title. */
export const itemMedia = style(
  layered({
    flex: "none",
    display: "inline-flex",
    alignItems: "center",
    color: fg.muted,
    selectors: { "&:has(> svg)": { alignSelf: "flex-start", height: "1lh" } },
  }),
);
globalStyle(`${itemMedia} > svg`, layered(besideText));
export const itemContent = style(layered({ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", overflowWrap: "break-word" }));
export const itemTitle = style(layered({ fontWeight: vars.fontWeight.bold }));
export const itemText = style(layered({ color: fg.muted, fontSize: vars.fontSize.label, lineHeight: onGrid(vars.lineHeight.text) }));
/** The title is the link, and its reach is the whole item. */
export const itemLink = style(
  layered({
    padding: 0,
    border: 0,
    backgroundColor: "transparent",
    color: "inherit",
    font: "inherit",
    textAlign: "start",
    textDecoration: "none",
    cursor: "pointer",
    outline: "none",
    selectors: { "&::after": { content: '""', position: "absolute", inset: 0 } },
  }),
);
export const itemActions = style(layered({ position: "relative", zIndex: 1, flex: "none", display: "flex", alignItems: "center", gap: vars.gap.inline }));

// --- Pagination
export const pagination = style(
  layered({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: vars.inset.popup, margin: 0, padding: 0, listStyle: "none" }),
);
export const paginationGap = style(
  layered({
    display: "grid",
    placeItems: "center",
    width: vars.size.controlSm,
    height: vars.size.controlSm,
    color: fg.muted,
    fontSize: vars.fontSize.label,
    fontWeight: vars.fontWeight.bold,
    lineHeight: oneLine,
  }),
);

// --- Carousel
export const carousel = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.message, minWidth: 0 }));
export const carouselList = style(
  layered({
    display: "flex",
    gap: vars.gap.content,
    margin: 0,
    padding: 0,
    listStyle: "none",
    overflowX: "auto",
    scrollSnapType: "x mandatory",
    scrollbarWidth: "none",
    borderRadius: vars.radius.control,
    outline: "none",
    overscrollBehaviorX: "contain",
    selectors: { "&:focus-visible": ring },
  }),
);
const per = (n: number) => `calc((100% - ${n - 1} * ${vars.gap.content}) / ${n})`;
export const carouselItem = recipe({
  base: layered({ flex: "none", width: "100%", minWidth: 0, scrollSnapAlign: "start" }),
  variants: {
    itemsPerView: {
      1: {},
      2: layered({ "@media": { [media.sm]: { width: per(2) } } }),
      3: layered({ "@media": { [media.sm]: { width: per(2) }, [media.lg]: { width: per(3) } } }),
    },
  },
  defaultVariants: { itemsPerView: 1 },
});
export type CarouselVariants = NonNullable<RecipeVariants<typeof carouselItem>>;
export const carouselControls = style(layered({ display: "flex", alignItems: "center", gap: vars.gap.inline }));
export const carouselStatus = style(
  layered({
    marginInlineEnd: "auto",
    color: fg.muted,
    fontSize: vars.fontSize.label,
    lineHeight: onGrid(vars.lineHeight.text),
    fontVariantNumeric: "tabular-nums",
  }),
);

// --- Resizable
export const resizable = style(
  layered({
    display: "flex",
    width: "100%",
    height: "100%",
    minHeight: 0,
    minWidth: 0,
    selectors: { "&[data-orientation=vertical]": { flexDirection: "column" } },
  }),
);
export const resizablePane = style(layered({ minWidth: 0, minHeight: 0, overflow: "auto", flex: 1 }));
export const resizableHandle = style(
  layered({
    position: "relative",
    flex: "none",
    display: "grid",
    placeItems: "center",
    width: 12,
    cursor: "col-resize",
    touchAction: "none",
    // Dragging it doesn't pick the text beside it.
    userSelect: "none",
    outline: "none",
    color: border.strong,
    borderRadius: vars.radius.mark,
    selectors: {
      "&[aria-orientation=horizontal]": { width: "auto", height: 12, cursor: "row-resize" },
      // The line, then a grip in its middle.
      "&::before": { content: '""', position: "absolute", insetBlock: 0, borderInlineStart: `1px solid ${border.default}` },
      "&[aria-orientation=horizontal]::before": { insetBlock: "auto", insetInline: 0, borderInlineStart: 0, borderTop: `1px solid ${border.default}` },
      "&::after": { content: '""', position: "relative", width: 4, height: 24, borderRadius: vars.radius.round, backgroundColor: "currentColor" },
      "&[aria-orientation=horizontal]::after": { width: 24, height: 4 },
      "&[data-dragging]": { color: border.accent },
      "&:focus-visible": { outline: `2px solid ${border.focus}`, outlineOffset: -1 },
    },
    "@media": { "(hover: hover)": { selectors: { "&:hover:not([data-dragging])": { color: border.control } } } },
  }),
);

// --- ScrollArea
export const scrollArea = recipe({
  base: layered({
    position: "relative",
    minWidth: 0,
    overflow: "auto",
    overscrollBehavior: "contain",
    scrollbarWidth: "thin",
    scrollbarColor: `${border.control} transparent`,
    borderRadius: vars.radius.item,
    outline: "none",
    selectors: { "&:focus-visible": ring },
  }),
  variants: { size: { sm: layered({ maxHeight: 160 }), md: layered({ maxHeight: 280 }), lg: layered({ maxHeight: 440 }), fill: layered({ height: "100%" }) } },
  defaultVariants: { size: "md" },
});
export type ScrollAreaVariants = NonNullable<RecipeVariants<typeof scrollArea>>;

// --- NavigationMenu
export const navigationMenu = style(layered({ display: "flex", flexWrap: "wrap", gap: vars.inset.popup, margin: 0, padding: 0, listStyle: "none" }));
export const navigationLink = style(
  layered({
    textDecoration: "none",
    selectors: {
      "&[aria-current]": { backgroundColor: bg.neutral },
      "&[aria-current][data-hovered]": { backgroundColor: bg.neutralHovered },
      "&[aria-current][data-pressed]": { backgroundColor: bg.neutralPressed },
    },
  }),
);
export const navigationPanel = style(layered({ boxSizing: "border-box", width: vars.width.sm, maxWidth: "100%", padding: vars.inset.popup, outline: "none" }));
/** The links in it. */
export const navigationPages = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.rows }));

// --- Sidebar
/** As tall as the window, or it would end where its text does. */
export const sidebarLayout = style(layered({ display: "flex", alignItems: "stretch", minHeight: "100dvh", minWidth: 0 }));
export const sidebar = style(
  layered({
    // Stays in view while the page scrolls.
    position: "sticky",
    top: 0,
    alignSelf: "flex-start",
    height: "100dvh",
    boxSizing: "border-box",
    flex: "none",
    display: "flex",
    flexDirection: "column",
    gap: vars.gap.content,
    width: vars.width.xs,
    overflow: "hidden auto",
    padding: vars.inset.panel,
    borderInlineEnd: `1px solid ${vars.sidebar.border}`,
    backgroundColor: vars.sidebar.bg,
    color: fg.default,
    lineHeight: vars.lineHeight.text,
    transition: eases("move", "width"),
    "@media": still,
    // Just the icons.
    selectors: { "&[data-collapsed]": { width: `calc(${vars.size.item} + 2 * ${vars.inset.panel} + 1px)` } },
  }),
);
/** The page beside it. */
export const sidebarPage = style(
  layered({ boxSizing: "border-box", flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: vars.gap.content, padding: vars.inset.surface }),
);
export const sidebarPageTop = style(layered({ display: "flex", alignItems: "center", gap: vars.gap.inline }));
/** Inside a drawer, which brings its own edge. The space is that of the column, so what is in it has the same place. */
export const sidebarInDrawer = style(
  layered({
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: vars.gap.content,
    flex: 1,
    minHeight: 0,
    overflow: "hidden auto",
    padding: vars.inset.panel,
  }),
);
globalStyle(`${dialog}:has(> ${sidebarInDrawer})`, layered({ padding: 0 }));
// What is clipped keeps this much more, for the focus ring of a link or a button at its edge.
const ringRoom = "4px";
/** As tall as a page's row, whatever is in it, so no page moves when it closes. An avatar lines up with the icons above it. */
export const sidebarHeader = style(
  layered({
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    alignItems: "center",
    minHeight: vars.size.item,
    flex: "none",
    whiteSpace: "nowrap",
    paddingBlock: ringRoom,
    paddingInline: `calc((${vars.size.item} - ${vars.size.controlSm}) / 2 + ${ringRoom})`,
    margin: `calc(-1 * ${ringRoom})`,
    // Unlike `hidden`, this never scrolls to something out of sight that gets focus.
    overflow: "clip",
  }),
);
// Closed, there is no room for buttons beside a name, so the keyboard skips them too.
globalStyle(`[data-collapsed] > ${sidebarHeader} ${itemActions}`, layered({ display: "none" }));
// A button there is a row like the pages, such as the one that opens a person's menu.
const rowButton = `${sidebarHeader} > [data-slot=button]`;
const rowLabel = `${rowButton} > ${buttonLabel}`;
globalStyle(
  rowButton,
  layered({
    justifyContent: "flex-start",
    minHeight: vars.size.item,
    marginInline: `calc((${vars.size.controlSm} - ${vars.size.item}) / 2)`,
    paddingInline: 0,
    overflow: "clip",
  }),
);
// An icon or a face stands in the middle of the part that stays when it closes. The button's border takes 1px.
globalStyle(rowLabel, layered({ boxSizing: "border-box", flex: 1, minWidth: 0, paddingInline: `calc((${vars.size.item} - 1em) / 2 - 1px)` }));
// The name is as far from a face as in an `Item`.
globalStyle(
  `${rowLabel}:where(:has(> [data-slot=avatar]:first-child))`,
  layered({ gap: vars.gap.message, paddingInlineStart: `calc((${vars.size.item} - ${vars.size.controlSm}) / 2 - 1px)` }),
);
// Only sideways: the text's box ends at its capitals, so a "g" reaches out of it.
globalStyle(`${rowLabel} > ${centeredText}`, layered({ minWidth: 0, overflowX: "clip", textOverflow: "ellipsis" }));
globalStyle(`${rowLabel} > ${buttonArrow}`, layered({ marginInlineStart: "auto" }));
globalStyle(`${sidebarHeader} > .${button.classNames.variants.isIconOnly.true}`, layered({ width: vars.size.item }));
// Closed, only what it starts with shows. The rest stays its name for screen readers.
globalStyle(`[data-collapsed] > ${rowLabel}`, layered({ flex: "none", justifyContent: "center", width: `calc(${vars.size.item} - 2px)`, paddingInline: 0 }));
globalStyle(`[data-collapsed] > ${rowLabel} > :not(:first-child)`, layered({ position: "absolute", opacity: 0 }));
// A larger face would be cut off.
globalStyle(
  `[data-collapsed] > ${sidebarHeader} [data-slot=avatar]`,
  layered({ width: vars.size.controlSm, height: vars.size.controlSm, fontSize: vars.fontSize.label }),
);
export const sidebarName = style(layered({ overflow: "hidden", textOverflow: "ellipsis", fontWeight: vars.fontWeight.bold }));
/** The name when closed: its first letter, as large as an avatar but square, for an app isn't a person. Not tinted, or it would look like the picked page. */
export const sidebarLetter = style(
  layered({
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    width: vars.size.controlSm,
    height: vars.size.controlSm,
    border: `1px solid ${border.default}`,
    borderRadius: vars.radius.control,
    backgroundColor: bg.control,
    color: fg.accent,
    fontWeight: vars.fontWeight.bold,
  }),
);
export const sidebarBody = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.content, flex: 1 }));
export const sidebarGroup = style(layered({ display: "flex", flexDirection: "column", gap: vars.gap.rows, margin: 0, padding: 0, listStyle: "none" }));
export const sidebarTitle = style(
  layered({
    margin: 0,
    paddingBlock: vars.inset.itemY,
    paddingInline: `calc((${vars.size.item} - ${vars.size.icon}) / 2)`,
    color: fg.muted,
    fontSize: vars.fontSize.label,
    fontWeight: vars.fontWeight.bold,
    lineHeight: onGrid(vars.lineHeight.text),
    whiteSpace: "nowrap",
    selectors: { "[data-collapsed] &": { visibility: "hidden", height: 0, paddingBlock: 0 } },
  }),
);
export const sidebarItem = style(
  layered({
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: vars.gap.inline,
    minHeight: vars.size.item,
    overflow: "hidden",
    // The icon keeps its place when the sidebar closes.
    paddingInline: `calc((${vars.size.item} - ${vars.size.icon}) / 2)`,
    borderRadius: vars.radius.item,
    color: fg.muted,
    textDecoration: "none",
    whiteSpace: "nowrap",
    cursor: "pointer",
    outline: "none",
    selectors: {
      "&[data-hovered]": { backgroundColor: bg.ghostHovered, color: fg.default },
      "&[data-pressed]": { backgroundColor: bg.ghostPressed, color: fg.default },
      "&[aria-current]": { backgroundColor: bg.selected, color: fg.accent, fontWeight: vars.fontWeight.bold },
      "&[aria-current][data-hovered]": { backgroundColor: bg.selectedHovered, color: fg.accentHovered },
      "&[aria-current][data-pressed]": { backgroundColor: bg.selectedPressed, color: fg.accentPressed },
      "&[data-focus-visible]": { outline: `2px solid ${border.focus}`, outlineOffset: -2 },
    },
  }),
);
globalStyle(`${sidebarItem}:is([data-hovered], [data-pressed]):not([aria-current]) > *`, layered(onFill));
globalStyle(`${sidebarItem}[aria-current] > *`, layered(onTint));
export const sidebarIcon = style(layered({ flex: "none", display: "grid", placeItems: "center", width: vars.size.icon, height: vars.size.icon }));
// Alone in the middle of its square, once the sidebar is closed.
globalStyle(`:not([data-collapsed] *) > ${sidebarIcon}`, layered(besideText));
export const sidebarText = style(
  layered({ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", selectors: { "[data-collapsed] &": { opacity: 0 } } }),
);
export const sidebarEnd = style(layered({ flex: "none", selectors: { "[data-collapsed] &": { display: "none" } } }));

// --- One-time codes
export const otp = style(layered({ position: "relative", display: "flex", gap: vars.gap.inline, width: "fit-content", maxWidth: "100%" }));
/** The real input lies over the boxes, unseen, so typing, pasting and filling in from a text message all work. */
export const otpInput = style(
  layered({
    position: "absolute",
    inset: 0,
    boxSizing: "border-box",
    width: "100%",
    height: "100%",
    margin: 0,
    padding: 0,
    border: 0,
    backgroundColor: "transparent",
    color: "transparent",
    caretColor: "transparent",
    fontSize: vars.fontSize.body,
    cursor: "text",
    outline: "none",
    selectors: { "&::selection": { color: "transparent", backgroundColor: "transparent" }, "&[data-disabled]": { cursor: "not-allowed" } },
  }),
);
export const otpBox = style(
  layered({
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    width: vars.size.controlMd,
    minWidth: 0,
    height: vars.size.controlLg,
    border: `1px solid ${border.control}`,
    borderRadius: vars.radius.control,
    backgroundColor: bg.default,
    fontSize: vars.fontSize.title,
    fontWeight: vars.fontWeight.bold,
    fontVariantNumeric: "tabular-nums",
    selectors: {
      "[data-hovered] > &": { borderColor: border.controlHovered },
      "[data-readonly] &": { backgroundColor: bg.subtle, borderColor: border.default },
      "[data-invalid] > &": { borderColor: border.danger },
      "[data-invalid][data-hovered] > &": { borderColor: border.dangerHovered },
      "[data-focus-within] > &[data-active]": { outline: `2px solid ${border.focus}`, outlineOffset: -1 },
      "[data-focus-within][data-invalid] > &[data-active]": { outlineColor: border.danger },
      "[data-disabled] > &": { opacity: vars.opacity.disabled, backgroundColor: bg.neutral },
    },
  }),
);

/** Text, an icon or a button inside an input's frame. */
export const fieldAddon = style(
  layered({
    flex: "none",
    display: "flex",
    alignItems: "center",
    color: fg.muted,
    whiteSpace: "nowrap",
    paddingBlock: `0 ${fieldTextLift}`,
    paddingInline: vars.inset.input,
    selectors: {
      "&:first-child": { paddingInlineEnd: 0 },
      "&:last-child": { paddingInlineStart: 0 },
      "&:has([data-slot=button])": { padding: vars.inset.focusRing },
    },
  }),
);
// What is typed continues the text before it, such as "https://".
globalStyle(`${fieldAddon}:first-child + input`, layered({ paddingInlineStart: vars.gap.title }));
// An icon stands apart from it, as beside any text.
globalStyle(`${fieldAddon}:first-child:has(> svg) + input`, layered({ paddingInlineStart: vars.gap.inline }));
globalStyle(`${fieldAddon} [data-slot=button]`, layered({ height: "100%", minHeight: 0, borderRadius: vars.radius.item }));
