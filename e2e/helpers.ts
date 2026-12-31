import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

interface Variable {
  name: string;
  /** The name of the one it takes its value from. */
  to?: string;
  /** Red, green and blue from 0 to 1, then how solid it is. */
  value?: number[];
}
const themes = JSON.parse(readFileSync("packages/tokens/dist/figma.json", "utf8")) as Record<"light" | "dark", { variables: Variable[] }>;

/** A color of the default brand as browsers write it, such as `color("bg/primary", "dark")`. Tests never repeat its value. */
export function color(name: string, theme: "light" | "dark" = "light") {
  const { variables } = themes[theme];
  let found = variables.find((v) => v.name === name);
  while (found?.to) found = variables.find((v) => v.name === found!.to);
  if (!found?.value) throw new Error(`No color is called ${name}`);
  return `rgb(${found.value
    .slice(0, 3)
    .map((part) => Math.round(part * 255))
    .join(", ")})`;
}

export const sample = (page: Page, name: string) => page.getByRole("region", { name });

export async function expectAccessible(page: Page, skipRules: string[] = [], skipParts: string[] = []) {
  // React Aria's hidden announcer keeps used-up messages for a few seconds. It is not our markup.
  const checker = ["[data-live-announcer]", ...skipParts].reduce((all, part) => all.exclude(part), new AxeBuilder({ page }));
  const { violations } = await checker.disableRules(skipRules).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
}
