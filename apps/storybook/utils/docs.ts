import * as icons from "@parfait-ui/icons";
import * as parfait from "@parfait-ui/react";
import { isValidElement, type ReactNode } from "react";
import data from "../../../packages/react/docs/code.json";

export interface Prop {
  type: string;
  default?: string;
  description: string;
  required?: boolean;
}

/** Every component and part, such as "Dialog.Title", with its props. Made from the code. */
export const parts = new Map(data.components.flatMap((c) => c.parts.map((p) => [p.name, p as { description: string; props: Record<string, Prop> }] as const)));

// Some parts are shared: Select.Label is also Field.Label. So one component can have several names.
const names = new Map<unknown, string[]>();
for (const name of parts.keys()) {
  const [component, part] = name.split(".") as [keyof typeof parfait, string?];
  const root = parfait[component] as unknown as Record<string, unknown>;
  const found = part ? root[part] : root;
  names.set(found, [...(names.get(found) ?? []), name]);
  // Building shortens the names of functions, and Storybook shows them.
  if (!part) Object.defineProperty(root, "name", { value: name, configurable: true });
}
// The code of an example has to name its icons too, or it can't be copied.
for (const [name, icon] of Object.entries(icons)) names.set(icon, [name]);
/** Its name inside `component`. */
const nameOf = (found: unknown, component = "Field") => {
  const all = names.get(found);
  return all?.find((name) => name.startsWith(`${component}.`)) ?? all?.find((name) => /^(Field|Dialog)\./.test(name)) ?? all?.[0];
};
const partOf = (found: unknown) => parts.get(nameOf(found) ?? "");

/** The type and default, as the tables show them. */
export const summary = ({ type, default: start }: Prop) => ({ type: { summary: type }, defaultValue: start === undefined ? undefined : { summary: start } });

/** How Storybook writes the code of a story that shows `component`. */
export const jsx = (component?: string) => ({
  displayName: (element: ReactNode) => {
    if (!isValidElement(element)) return "Unknown";
    return typeof element.type === "string"
      ? element.type
      : (nameOf(element.type, component) ?? (element.type as { displayName?: string }).displayName ?? "Component");
  },
  functionValue: () => "() => …",
  // Only what someone would write themselves.
  filterProps: (value: unknown, key: string) => value !== undefined && value !== false && value !== null && typeof value !== "function" && key !== "key",
});

/** How Storybook describes components: from our own description of the props, and with the names people write. */
export const parameters = {
  docs: {
    // The JSX a story shows, not how the story is written.
    source: { type: "dynamic" },
    extractArgTypes: (component: unknown) =>
      Object.fromEntries(
        Object.entries(partOf(component)?.props ?? {}).map(([name, prop]) => [
          name,
          { name, description: prop.description, type: { required: prop.required }, table: summary(prop) },
        ]),
      ),
    extractComponentDescription: (component: unknown) => partOf(component)?.description ?? "",
  },
  jsx: jsx(),
};
