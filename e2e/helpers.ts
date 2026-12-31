import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export const sample = (page: Page, name: string) => page.getByRole("region", { name });

export async function expectAccessible(page: Page, skipRules: string[] = [], skipParts: string[] = []) {
  // React Aria's hidden announcer keeps used-up messages for a few seconds. It is not our markup.
  const checker = ["[data-live-announcer]", ...skipParts].reduce((all, part) => all.exclude(part), new AxeBuilder({ page }));
  const { violations } = await checker.disableRules(skipRules).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
}
