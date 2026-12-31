import { globalLayer, globalStyle, style, type GlobalStyleRule } from "@vanilla-extract/css";
import { vars } from "@parfait-ui/tokens";
import { states, utilities } from "./layers.css.js";
import { eases, layered, onFill, onTint } from "./layered.js";
import { stateClass, stateProperties, stateVar, type StateProperty } from "./stateNames.js";

type Rule = { on?: string; media?: string };
/** An element in that state. `:where()` counts for nothing, so only the layers below say which state wins. */
const is = (...found: string[]): Rule => ({ on: `&:where(${found.join(", ")})` });
const media = (query: string): Rule => ({ media: query });
const not = "not(:disabled, [data-disabled], [aria-disabled=true])";

const found = {
  hover: [":hover", "[data-hovered]"],
  active: [":active", "[data-pressed]"],
  focus: [":focus", "[data-focused]"],
  focusWithin: [":focus-within", "[data-focus-within]"],
  focusVisible: [":focus-visible", "[data-focus-visible]"],
  disabled: [":disabled", "[data-disabled]", "[aria-disabled=true]"],
  checked: [":checked", "[data-checked]", "[aria-checked=true]", "[data-state=checked]"],
  expanded: ["[aria-expanded=true]", "[data-expanded]", "[data-state=expanded]"],
  invalid: ["[data-invalid]", "[aria-invalid=true]", "[data-state=invalid]"],
};
type Shared = keyof typeof found;
/** What the parent with the class `group`, or the sibling before it with the class `peer`, is doing. */
const around = (state: Shared): Record<"group" | "peer", Rule> => {
  const its = `:where(${found[state].join(", ")})${state === "hover" || state === "active" ? `:${not}` : ""}`;
  return { group: { on: `:where(.group${its}) &` }, peer: { on: `:where(.peer${its} ~ *)&` } };
};
/** A tap leaves `:hover` behind, so it counts only where something can hover. */
const canHover = "(hover: hover)";

/** Every state prop, from weak to strong. Each group is a layer, so a later one wins, however its rule is written. */
const layers = {
  environment: {
    _landscape: media("(orientation: landscape)"),
    _portrait: media("(orientation: portrait)"),
    _motionSafe: media("(prefers-reduced-motion: no-preference)"),
    _motionReduce: media("(prefers-reduced-motion: reduce)"),
    _lessContrast: media("(prefers-contrast: less)"),
    _moreContrast: media("(prefers-contrast: more)"),
    _highContrast: media("(forced-colors: active)"),
    _print: media("print"),
  },
  place: {
    _ltr: is(":dir(ltr)"),
    _rtl: is(":dir(rtl)"),
    _horizontal: is("[data-orientation=horizontal]"),
    _vertical: is("[data-orientation=vertical]"),
    _odd: is(":nth-of-type(odd)"),
    _even: is(":nth-of-type(even)"),
    _notFirst: is(":not(:first-of-type)"),
    _notLast: is(":not(:last-of-type)"),
    _first: is(":first-of-type"),
    _last: is(":last-of-type"),
    _only: is(":only-child"),
    _empty: is(":empty", "[data-empty]"),
  },
  status: {
    _required: is("[data-required]", "[aria-required=true]"),
    _readOnly: is("[data-readonly]", "[aria-readonly=true]"),
    _incomplete: is("[data-incomplete]"),
    _complete: is("[data-complete]"),
    _closed: is("[data-closed]", "[data-state=closed]"),
    _open: is("[data-open]", "[data-state=open]"),
    _peerExpanded: around("expanded").peer,
    _groupExpanded: around("expanded").group,
    _expanded: is(...found.expanded),
    _unavailable: is("[data-unavailable]"),
    _today: is("[data-today]"),
    _now: is("[data-now]"),
    _current: is("[data-current]", "[aria-current]:not([aria-current=false])"),
    _currentPage: is("[aria-current=page]"),
    _currentStep: is("[aria-current=step]"),
    _peerChecked: around("checked").peer,
    _groupChecked: around("checked").group,
    _indeterminate: is("[data-indeterminate]", "[aria-checked=mixed]", "[data-state=indeterminate]"),
    _checked: is(...found.checked),
    _selected: is("[data-selected]", "[aria-selected=true]"),
    _rangeStart: is("[data-range-start]"),
    _rangeEnd: is("[data-range-end]"),
    _target: is(":target"),
    _fullscreen: is(":fullscreen", "[data-fullscreen]"),
    _valid: is("[data-valid]", "[data-state=valid]"),
    _peerInvalid: around("invalid").peer,
    _groupInvalid: around("invalid").group,
    _invalid: is(...found.invalid),
  },
  hovered: {
    _peerHover: { ...around("hover").peer, media: canHover },
    _groupHover: { ...around("hover").group, media: canHover },
    _hover: { on: `&:where(${found.hover.join(", ")}):where(:${not})`, media: canHover },
  },
  focused: {
    _peerFocusWithin: around("focusWithin").peer,
    _groupFocusWithin: around("focusWithin").group,
    _focusWithin: is(...found.focusWithin),
    _peerFocus: around("focus").peer,
    _groupFocus: around("focus").group,
    _focus: is(...found.focus),
    _peerFocusVisible: around("focusVisible").peer,
    _groupFocusVisible: around("focusVisible").group,
    _focusVisible: is(...found.focusVisible),
    _highlighted: is("[data-highlighted]"),
  },
  pressed: {
    _peerActive: around("active").peer,
    _groupActive: around("active").group,
    _active: { on: `&:where(${found.active.join(", ")}):where(:${not})` },
    _pressed: is("[aria-pressed=true]", "[data-pressed]"),
    _grabbed: is("[aria-grabbed=true]", "[data-grabbed]"),
    _dragging: is("[data-dragging]"),
  },
  off: {
    _loading: is("[data-loading]", "[data-pending]", "[aria-busy=true]"),
    _peerDisabled: around("disabled").peer,
    _groupDisabled: around("disabled").group,
    _disabled: is(...found.disabled),
  },
} satisfies Record<string, Record<string, Rule>>;

type Layers = typeof layers;
/** The name of every state prop. */
export type StateProp = { [L in keyof Layers]: keyof Layers[L] }[keyof Layers] & string;

const properties = Object.entries(stateProperties) as [StateProperty, string][];
/** Badges and quiet buttons in a box that fills in a state: they still have to show. */
const inside = { fill: onFill, tint: onTint } as const;

const add = (layer: string, state: string, { on = "&", media: query }: Rule) => {
  const write = (part: Parameters<typeof stateClass>[1], rule: GlobalStyleRule, child = "") =>
    globalStyle(on.replace("&", `.${stateClass(state, part)}`) + child, {
      "@layer": { [layer]: query ? { "@media": { [query]: rule } } : rule },
    } as GlobalStyleRule);
  for (const [name, property] of properties) write(name, { [property]: `var(${stateVar(state, name)})` });
  for (const part of ["fill", "tint"] as const) write(part, inside[part] as GlobalStyleRule, " > *");
};
add(utilities, "_rest", {});
for (const [name, rules] of Object.entries(layers)) {
  const layer = globalLayer({ parent: states }, name);
  for (const [state, rule] of Object.entries(rules)) add(layer, state, rule);
}

const { bg } = vars;
/** The backgrounds that need the class `fill` or `tint`. */
export const boxFills: Record<keyof typeof inside, string[]> = {
  fill: [bg.neutral, bg.neutralHovered, bg.neutralPressed, bg.ghostHovered, bg.ghostPressed],
  tint: [bg.accentSubtle, bg.selected, bg.selectedHovered, bg.selectedPressed],
};

/** For a box that has any state. */
export const boxChanges = style(
  layered({
    transition: eases("state", "background-color", "border-color", "color", "box-shadow"),
    "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
  }),
);
