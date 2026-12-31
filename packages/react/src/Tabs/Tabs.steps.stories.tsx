import { Button, Tabs } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, waitFor, within } from "storybook/test";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September"];

const meta = {
  title: "Steps/Tabs",
  component: Tabs,
  args: { "aria-label": "Month", items: months.map((label) => ({ value: label, label, content: `Plans for ${label}` })) },
  render: (args) => (
    <div style={{ width: 360 }}>
      <Tabs {...args} />
    </div>
  ),
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

const arrow = (root: HTMLElement, side: "left" | "right") => root.querySelector<HTMLElement>(`[data-side="${side}"] button`);
/** Whether all of a tab can be seen, and not only the part an arrow leaves. */
const isInSight = (root: HTMLElement, name: string) => {
  const box = within(root).getByRole("tab", { name }).getBoundingClientRect();
  const row = within(root).getByRole("tablist").getBoundingClientRect();
  const [left, right] = [arrow(root, "left")?.getBoundingClientRect().right ?? row.left, arrow(root, "right")?.getBoundingClientRect().left ?? row.right];
  return box.left >= left - 1 && box.right <= right + 1;
};

export const Arrows: Story = {
  play: async ({ canvas, canvasElement: root, userEvent }) => {
    await waitFor(() => expect(arrow(root, "right")).not.toBeNull());
    await expect(arrow(root, "left")).toBeNull();
    await userEvent.click(arrow(root, "right")!);
    await waitFor(() => expect(arrow(root, "left")).not.toBeNull());
    // Looking further along doesn't open another tab.
    await expect(canvas.getByRole("tab", { selected: true })).toHaveTextContent("January");
    await waitFor(() => expect(isInSight(root, "January")).toBe(false));
    await userEvent.click(arrow(root, "left")!);
    await waitFor(() => expect(arrow(root, "left")).toBeNull(), { timeout: 3000 });
    await expect(isInSight(root, "January")).toBe(true);
  },
};

const lastByKeyboard: Story["play"] = async ({ canvas, canvasElement: root, userEvent }) => {
  await userEvent.click(canvas.getByRole("tab", { name: "January" }));
  await userEvent.keyboard("{End}");
  await expect(canvas.getByRole("tab", { selected: true })).toHaveTextContent("September");
  await waitFor(() => expect(isInSight(root, "September")).toBe(true), { timeout: 3000 });
  await userEvent.keyboard("{Home}");
  await waitFor(() => expect(isInSight(root, "January")).toBe(true), { timeout: 3000 });
};

export const LastByKeyboard: Story = { play: lastByKeyboard };

/** The browser only scrolls to what has the focus, so here the tabs do it themselves. */
export const PickedFromElsewhere: Story = {
  render: function Render(args) {
    const [month, setMonth] = useState("January");
    return (
      <div style={{ width: 360 }}>
        <Button onPress={() => setMonth("August")}>Go to August</Button>
        <Tabs {...args} value={month} onChange={setMonth} />
      </div>
    );
  },
  play: async ({ canvas, canvasElement: root, userEvent }) => {
    await waitFor(() => expect(isInSight(root, "January")).toBe(true));
    await userEvent.click(canvas.getByRole("button", { name: "Go to August" }));
    await waitFor(() => expect(isInSight(root, "August")).toBe(true), { timeout: 3000 });
  },
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl" style={{ width: 360 }}>
      <Tabs {...args} />
    </div>
  ),
  play: lastByKeyboard,
};
