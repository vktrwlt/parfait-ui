import { box, boxChanges, boxEdge, boxFills, sprinkles, stateClass, stateVar, vars, type StateProp } from "@parfait-ui/styles";
import type { CSSProperties, Ref } from "react";
import type { Token } from "../ownTokens.js";
import { isOwnToken, join, type HtmlProps } from "../shared.js";

type Tokens = typeof vars;
/** One value, or one per screen width. */
type Responsive<T> = T | { base?: T; sm?: T; md?: T; lg?: T };
type Space = keyof Tokens["space"];
/** A step of the scale, or a distance by purpose. */
type Gap = Space | "title" | "heading" | "inline" | "choices" | "paragraphs" | "content" | "subsection" | "fields" | "section" | "display" | "chapter";

/** What may change in a state. Never its size or the space inside, or everything around it would move. */
type StateLook = Pick<BoxProps, "bg" | "color" | "border" | "shadow">;
type States = { [S in StateProp]?: StateLook };

export interface BoxProps extends HtmlProps<HTMLElement>, States {
  ref?: Ref<HTMLElement>;
  /** The HTML element to use. @default "div" */
  as?: "div" | "section" | "main" | "header" | "footer" | "nav" | "aside" | "article" | "ul" | "ol" | "li" | "span";
  /** Space inside, on every side, in steps of 4px: 4 is 16px, and 0.5 is 2px. */
  padding?: Responsive<Space>;
  /** Space inside, left and right. */
  paddingX?: Responsive<Space>;
  /** Space inside, top and bottom. */
  paddingY?: Responsive<Space>;
  /** Background color. Or a token of your own. */
  bg?: keyof Tokens["bg"] | Token<"bg">;
  /** Text color. */
  color?: keyof Tokens["fg"] | Token<"fg">;
  /** A 1px line around it, in this color. */
  border?: keyof Tokens["border"] | Token<"border">;
  /** Rounded corners. Prefer the names by purpose: "control" or "surface". */
  radius?: keyof Tokens["radius"];
  shadow?: keyof Tokens["shadow"];
  /** The most it can grow to: 280, 400, 560, 720 or 1024px. */
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Fill the width up to `maxWidth`, and sit in the middle when there is more. For a page. */
  center?: boolean;
  /** Fill the space left over in a row. */
  grow?: boolean;
  /** "none" hides it, such as `{ base: "none", md: "block" }` on small screens. */
  display?: Responsive<"none" | "block" | "flex" | "grid">;
  /** Its look under the pointer: `{ bg: "subtle" }`. The guide "States" lists the others, such as `_first`, `_focusWithin` and `_groupHover`. */
  _hover?: StateLook;
}

type StyleValues = Parameters<typeof sprinkles>[0];

const groups = { bg: vars.bg, color: vars.fg, border: vars.border, shadow: vars.shadow } as const;

/** The classes of a state, and the variables they read. */
function lookOf(state: string, look: StateLook) {
  const classes: string[] = [];
  const values: Record<string, string> = {};
  for (const property of Object.keys(groups) as (keyof typeof groups)[]) {
    const token = look[property];
    if (!token) continue;
    const value = (groups[property] as Record<string, string>)[token] ?? token;
    values[stateVar(state, property)] = value;
    classes.push(stateClass(state, property));
    if (property === "border") classes.push(boxEdge);
    if (property === "bg") for (const part of ["fill", "tint"] as const) if (boxFills[part].includes(value)) classes.push(stateClass(state, part));
  }
  return { classes, values };
}

/** Splits style props, which become classes, from everything else. */
export function boxProps({ className, style, ...props }: Record<string, unknown> & { className?: string; style?: CSSProperties }) {
  const classes: string[] = [];
  let values: CSSProperties | undefined;
  const add = (state: string, look: StateLook) => {
    const { classes: more, values: own } = lookOf(state, look);
    classes.push(...more);
    values = { ...values, ...own };
  };
  const styles: Record<string, unknown> = {};
  const rest: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(props)) {
    // There is no class for a color of the app's own.
    if (name in groups && isOwnToken(value)) add("_rest", { [name]: value });
    else if (name.startsWith("_")) {
      if (!value) continue;
      add(name, value);
      classes.push(boxChanges);
    } else if (!sprinkles.properties.has(name as keyof StyleValues)) rest[name] = value;
    // The style library only knows names, not true and false. False is the same as leaving it out.
    else if (value !== false) styles[name] = value === true ? "true" : value;
  }
  return {
    ...rest,
    style: values ? { ...values, ...style } : style,
    className: join([box, ...new Set(classes), sprinkles(styles as StyleValues)].join(" "), className),
  };
}

/** A plain container with spacing, color and border props. To arrange children, use `Stack` or `Grid`. */
export function Box({ as: Tag = "div", ...props }: BoxProps) {
  // Every allowed element takes the same props; only TypeScript sees their refs as different.
  const Element = Tag as "div";
  return <Element data-slot="box" {...boxProps(props as Record<string, unknown>)} />;
}
export type { Gap, Responsive };
