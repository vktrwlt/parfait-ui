import { Box, Button, ContextMenu, DatePicker, Popover, Select, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, screen, waitFor } from "storybook/test";

const meta = {
  title: "Steps/Popups",
  parameters: { layout: "fullscreen", viewport: { options: { low: { name: "Low window", styles: { width: "480px", height: "300px" } } } } },
} satisfies Meta;

export default meta;

type Story = StoryObj;

const edges = (el: Element) => {
  const { left, right, top, bottom } = el.getBoundingClientRect();
  return { left: Math.round(left), right: Math.round(right), top: Math.round(top), bottom: Math.round(bottom) };
};
const popup = () => document.querySelector('[data-slot$="-popup"]')!;

/** A long list in a low window scrolls. It stays in line with its box, 8px away, and inside the window. */
export const LongList: Story = {
  globals: { viewport: { value: "low" } },
  render: () => (
    <Box padding={4} style={{ width: 260 }}>
      <Select label="Seats" options={Array.from({ length: 40 }, (_, i) => ({ value: `${i + 1}`, label: `${i + 1}` }))} />
    </Box>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button");
    await userEvent.click(button);
    await screen.findByRole("listbox");
    await waitFor(() => expect(edges(popup()).left).toBe(edges(button).left));
    await expect(edges(popup()).bottom).toBeLessThanOrEqual(innerHeight);
    await expect(edges(popup()).top).toBe(edges(button).bottom + 8);
  },
};

/** Lines up at the end too when it has to scroll. */
export const LongPopoverAtTheEnd: Story = {
  globals: { viewport: { value: "low" } },
  render: () => (
    <Stack align="end" style={{ width: 420 }}>
      <Popover trigger={<Button>History</Button>} aria-label="History" placement="bottom end">
        <Stack gap="inline">
          {Array.from({ length: 20 }, (_, i) => (
            <Text key={i}>Version {i + 1}</Text>
          ))}
        </Stack>
      </Popover>
    </Stack>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "History" });
    await userEvent.click(button);
    await screen.findByRole("dialog");
    await expect(popup().scrollHeight).toBeGreaterThan(popup().clientHeight);
    await waitFor(() => expect(edges(popup()).right).toBe(edges(button).right));
  },
};

/** Lines up at the end, where its button is, also when the calendar has to scroll. */
export const LowCalendar: Story = {
  globals: { viewport: { value: "low" } },
  render: () => (
    <Box padding={4} style={{ width: 420 }}>
      <DatePicker label="Due" defaultValue="2026-12-24" />
    </Box>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Calendar/ }));
    await screen.findByRole("dialog");
    const input = canvasElement.querySelector('[data-slot="date-picker-input"]')!;
    await waitFor(() => expect(edges(popup()).right).toBe(edges(input).right));
    await expect(edges(popup()).bottom).toBeLessThanOrEqual(innerHeight);
    // The picked day is scrolled to.
    const day = screen.getByRole("button", { name: /December 24/ });
    await expect(popup().scrollHeight).toBeGreaterThan(popup().clientHeight);
    await waitFor(() => expect(edges(day).bottom).toBeLessThanOrEqual(edges(popup()).bottom));
  },
};

export const SecondRightClick: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <ContextMenu aria-label="File" items={[{ label: "Rename" }]}>
      <Box padding={8} bg="subtle" style={{ height: 240 }}>
        report.pdf
      </Box>
    </ContextMenu>
  ),
  play: async ({ canvasElement }) => {
    const { left, top } = edges(canvasElement.querySelector('[data-slot="context-menu"]')!);
    /** At a place in the window, on whatever is there, as a real one. */
    const rightClick = (x: number, y: number) => fireEvent.contextMenu(document.elementFromPoint(x, y) ?? document.body, { clientX: x, clientY: y, button: 2 });
    const isAt = (x: number, y: number) =>
      waitFor(() => {
        expect(Math.abs(edges(popup()).left - x)).toBeLessThanOrEqual(1);
        expect(Math.abs(edges(popup()).top - y)).toBeLessThanOrEqual(1);
      });
    rightClick(left + 20, top + 20);
    await screen.findByRole("menu");
    await isAt(left + 20, top + 20);
    rightClick(left + 200, top + 100);
    await isAt(left + 200, top + 100);
    rightClick(innerWidth - 5, innerHeight - 5);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
};
