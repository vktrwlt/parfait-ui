import { IconFolder, IconMail } from "@parfait-ui/icons";
import type { StoryContext, StoryObj } from "@storybook/react-vite";
import { cloneElement, useEffect, useRef, useState, type ReactElement } from "react";
import { UPDATE_STORY_ARGS } from "storybook/internal/core-events";
import { addons } from "storybook/preview-api";
import { fn } from "storybook/test";
import { jsx, parts, summary, type Prop } from "./docs";

// Each control's value depends on its component, so the props can't have one type here.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Args = Record<string, any>;

interface Options {
  /** Starting values. Every other prop starts at its documented default. */
  args?: Args;
  /** Controls for the props of parts: `{ text: "Text.children" }`. */
  parts?: Record<string, string>;
  /** Controls for what isn't a prop, such as what `toast()` takes. */
  extras?: Record<string, Prop>;
  /** For props that can't be typed in, such as icons: a name to pick, and what it stands for. */
  choices?: Record<string, Record<string, unknown>>;
  /** The lowest and highest number a control allows. */
  ranges?: Record<string, [min: number, max: number]>;
  /** Props that stay without a control, and why. */
  off?: Record<string, string>;
  /** What must be set before a control shows anything: `{ pendingLabel: { isPending: true } }`. "*" is for all the others. */
  needs?: Record<string, Args>;
  /** How to see a control work when it takes a click or a key. "*" is for all the others. */
  tries?: Record<string, string>;
  /** Props read only when the component appears, besides `default…` ones. Changing one starts it again. */
  starts?: string[];
  /** Gets every prop and part, by the names above. */
  render: (args: Args) => ReactElement;
}

const notSet = "Not set";

/** What a component reports through a handler. The control moves along, so it always shows the truth. */
const reports: Record<string, string[]> = {
  onChange: ["value", "isSelected", "page"],
  onOpenChange: ["isOpen"],
  onExpandedChange: ["isExpanded"],
  onSelectionChange: ["selectedKeys"],
  onSearchChange: ["search"],
  onPageChange: ["page"],
  onThemeChange: ["theme"],
  onDensityChange: ["density"],
};
/** Props a component reads only when it appears. Changing one starts it again. */
const isStart = (name: string) => /^(default[A-Z]|autoFocus$)/.test(name);
/** Whether something else controls the same thing: `defaultValue` has `value`, and `defaultOpen` has `isOpen`. */
const hasTwin = (name: string, others: string[]) =>
  isStart(name) && others.some((other) => other.toLowerCase() === name.slice(7).toLowerCase() || other === `is${name.slice(7)}`);

function read(text: string | undefined): unknown {
  try {
    return text === undefined ? undefined : JSON.parse(text);
  } catch {
    return undefined; // Described in words, such as "from `level`".
  }
}

/** The values of a type such as `"sm" | "md"`, or nothing when it isn't a list. */
function listed(type: string) {
  const values = type
    .replace(/, or \{.*$/, "")
    .split(" | ")
    .filter((t) => t !== "(string & {})" && !t.startsWith("Token<"))
    .map(read);
  return values.every((v) => typeof v === "string" || typeof v === "number")
    ? (values as (string | number)[]).sort((a, b) =>
        typeof a === "number" && typeof b === "number" ? a - b : typeof a === "number" ? -1 : typeof b === "number" ? 1 : 0,
      )
    : undefined;
}

/**
 * A component's Playground: one story in which every prop has a control. The controls come from the
 * same description of the props that agents read, so a new prop gets one by itself.
 */
export function playground(
  component: string,
  { args: given = {}, parts: inside = {}, extras = {}, choices = {}, ranges = {}, off = {}, needs = {}, tries = {}, starts = [], render }: Options,
): StoryObj {
  const own = parts.get(component)?.props;
  if (!own) throw new Error(`No component is called ${component}`);
  const args: Args = {};
  const argTypes: Args = {};

  const add = (name: string, prop: Prop, category: string) => {
    const start = name in given ? given[name] : read(prop.default);
    const table = { category, ...summary(prop) };
    const isError = name === "errorMessage" && "isInvalid" in own;
    const need = needs[name] ?? (isError ? { isInvalid: true } : name in (needs["*"] ?? {}) || name.startsWith("on") ? undefined : needs["*"]);
    const tryIt = tries[name] ?? (need || !tries["*"] || tries["*"].includes(`\`${name}\``) ? undefined : tries["*"]);
    const hint = off[name]
      ? `No control: ${off[name]}`
      : need
        ? `Shows with ${Object.entries(need)
            .map(([other, value]) => `\`${other}\`${value === true ? " on" : value === "" ? " empty" : ` set to ${JSON.stringify(value)}`}`)
            .join(" and ")}.`
        : tryIt && `To see it: ${tryIt}`;
    const description = [prop.description, hint].filter(Boolean).join("\n\n");
    const set = (control: unknown, more: Args = {}, value: unknown = start) => {
      argTypes[name] = {
        name,
        type: { required: !!prop.required },
        description,
        needs: need,
        tries: tryIt,
        table,
        control,
        options: undefined,
        mapping: undefined,
        ...more,
      };
      if (value !== undefined) args[name] = value;
    };
    const pick = (options: (string | number)[], mapping: Args) => {
      const all = prop.required || (start !== undefined && !(name in choices)) ? options : [notSet, ...options];
      set({ type: all.length > 5 ? "select" : "inline-radio" }, { options: all, mapping: { [notSet]: undefined, ...mapping } }, start ?? notSet);
    };
    const list = listed(prop.type);
    const isHandler = /^on[A-Z]/.test(name) && prop.type.includes("=>");
    if (isHandler) set(false, {}, name in given ? start : fn());
    else if (off[name] || name === "className" || hasTwin(name, [...Object.keys(own), ...Object.keys(inside)])) set(false, {}, given[name]);
    else if (choices[name]) pick(Object.keys(choices[name]), choices[name]);
    else if (prop.type.startsWith("boolean")) set("boolean", {}, start ?? false);
    else if (list) pick(list, {});
    else if (prop.type === "number") set({ type: "number", ...(ranges[name] && { min: ranges[name][0], max: ranges[name][1] }) });
    else if (typeof start === "object") set("object");
    else if (/^(string|HTML\w+)($| \|)/.test(prop.type) || typeof start === "string") set("text");
    else set(false);
  };

  for (const [name, prop] of Object.entries(own)) add(name, prop, component);
  for (const [name, path] of Object.entries(inside)) {
    const dot = path.lastIndexOf(".");
    const prop = parts.get(path.slice(0, dot))?.props[path.slice(dot + 1)];
    if (!prop) throw new Error(`${path} doesn't exist`);
    add(name, prop, path.slice(0, dot));
  }

  for (const [name, prop] of Object.entries(extras)) add(name, prop, "Shown");

  // Its own props come before those of its parts, and what has a control before what doesn't.
  const order = Object.keys(argTypes).sort((a, b) => Number(!(a in own)) - Number(!(b in own)) || Number(!argTypes[a].control) - Number(!argTypes[b].control));

  const startKey = (values: Args) =>
    JSON.stringify(
      Object.keys(argTypes)
        .filter((name) => isStart(name) || starts.includes(name))
        .map((name) => values[name]),
    );
  return {
    args,
    argTypes,
    parameters: { controls: { include: order, sort: "none", expanded: true }, docs: { source: { type: "dynamic" } }, jsx: jsx(component) },
    render: function Playground(current: Args, { id }: StoryContext) {
      const live = useReported(current, id);
      // Clearing a text control leaves the prop out, unless empty text is its value or it can't do without.
      for (const [name, value] of Object.entries(live)) if (value === "" && name !== "value") live[name] = own[name]?.required ? args[name] : undefined;
      const element = render(live);
      const key = startKey(current);
      return key === startKey(args) ? element : cloneElement(element, { key });
    } as StoryObj["render"],
  };
}

/** Keeps what the component reports, at once for the component and a moment later for the control. */
function useReported(current: Args, storyId: string) {
  const [reported, setReported] = useState<Args>({});
  const last = useRef(current);
  const sent = useRef<string[]>([]);
  useEffect(() => {
    const changed = Object.keys(current).filter((name) => current[name] !== last.current[name]);
    last.current = current;
    for (const name of changed) {
      // Our own report coming back. Older ones may still be on their way while someone types.
      const echo = sent.current.indexOf(`${name}=${JSON.stringify(current[name])}`);
      if (echo >= 0) sent.current.splice(0, echo + 1);
      else setReported((all) => Object.fromEntries(Object.entries(all).filter(([other]) => other !== name)));
    }
  }, [current]);

  const live: Args = { ...current, ...reported };
  for (const [handler, names] of Object.entries(reports)) {
    const name = names.find((n) => n in current);
    if (!name || !(handler in current)) continue;
    live[handler] = (value: unknown, ...rest: unknown[]) => {
      current[handler]?.(value, ...rest);
      setReported((all) => ({ ...all, [name]: value }));
      sent.current.push(`${name}=${JSON.stringify(value)}`);
      addons.getChannel().emit(UPDATE_STORY_ARGS, { storyId, updatedArgs: { [name]: value } });
    };
  }
  return live;
}

/** Leaves out a date that is half typed. */
export const wholeDate = (value: unknown) =>
  typeof value === "string" && /^\d{4}-\d\d-\d\d$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().startsWith(value)
    ? value
    : undefined;
/** Leaves out a time that is half typed. */
export const wholeTime = (value: unknown) => (typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : undefined);

export const icons = {
  Folder: <IconFolder />,
  Mail: <IconMail />,
};

/** Ways to write a number, for `formatOptions`. */
export const numberFormats = { Percent: { style: "percent" }, Euros: { style: "currency", currency: "EUR" }, Kilometers: { style: "unit", unit: "kilometer" } };

const picture = (sky: string, sun: string, sea: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="${sky}"/><circle cx="80" cy="52" r="16" fill="${sun}"/><rect y="56" width="160" height="34" fill="${sea}"/></svg>`)}`;
/** Drawings, so the stories need no network. */
export const pictures = { Sunset: picture("#f0b27a", "#fdf0d3", "#1d5a91"), Night: picture("#1f2747", "#e8e6d9", "#0f1a2e") };
export const photo = pictures.Sunset;
/** Values to pick from, named by themselves. */
export const same = (...values: string[]) => Object.fromEntries(values.map((value) => [value, value]));
