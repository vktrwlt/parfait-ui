import { readFileSync } from "node:fs";

const groups = JSON.parse(readFileSync("packages/react/groups.json", "utf8")) as Record<string, string[]>;

/** "datepicker--basic" to Storybook's own id, "inputs-datepicker--basic", so moving a component to another group breaks no test. */
export function storyId(id: string) {
  const name = id.split("--")[0];
  const group = Object.keys(groups).find((g) => groups[g]!.some((c) => c.toLowerCase() === name));
  if (!group) throw new Error(`No component is called ${name}`);
  return `${group.toLowerCase().replaceAll(" ", "-")}-${id}`;
}
