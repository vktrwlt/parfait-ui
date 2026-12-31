import { Item } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { ReportItems } from "./examples/pressable";

const meta = { title: "Steps/Item", component: Item } satisfies Meta<typeof Item>;

export default meta;

/** What fills when hovered has as much room under the text as over it, in the first and last row too. */
export const FillsEvenlyBetweenLines: StoryObj = {
  render: () => <ReportItems onOpen={() => {}} />,
  play: async ({ canvas }) => {
    const rows = canvas.getAllByRole("listitem");
    await expect(rows).toHaveLength(3);
    for (const row of rows) {
      const { paddingTop, paddingBottom, borderRadius } = getComputedStyle(row);
      await expect(parseFloat(paddingTop)).toBeGreaterThan(0);
      await expect(paddingBottom).toBe(paddingTop);
      // Round corners would bend the line above it.
      await expect(borderRadius).toBe("0px");
    }
  },
};
