import { Sidebar } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

const meta = {
  title: "Steps/Sidebar",
  component: Sidebar,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Sidebar>;

export default meta;

type Story = StoryObj;

/** On a phone it opens over the page, and goes once a link is followed. */
export const OnAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  render: () => (
    <Sidebar aria-label="Main" title="Acme" items={[{ label: "Projects", href: "#projects", icon: <svg /> }]}>
      Page
    </Sidebar>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(screen.queryByRole("link", { name: "Projects" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: /sidebar|menu/i }));
    const link = await screen.findByRole("link", { name: "Projects" });
    // As people do, once it stands still.
    await Promise.all(document.getAnimations().map((animation) => animation.finished));
    // The space around it is that of the column on a wide screen, not the larger one of a dialog.
    const sidebar = screen.getByRole("navigation", { name: "Main" });
    await expect(getComputedStyle(sidebar.parentElement!).padding).toBe("0px");
    // From the sidebar's own edge, because it may still be sliding in.
    const inset = link.getBoundingClientRect().left - sidebar.getBoundingClientRect().left;
    await expect(inset).toBeCloseTo(parseFloat(getComputedStyle(sidebar).paddingLeft), 1);
    // An app's router changes the page by itself.
    document.addEventListener("click", (event) => event.preventDefault(), { capture: true, once: true });
    await userEvent.click(link);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};
