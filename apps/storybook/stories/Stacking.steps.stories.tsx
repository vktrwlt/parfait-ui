import { Button, Dialog, Provider, Select, Stack, toast, Toaster } from "@parfait-ui/react";
import { core } from "@parfait-ui/react/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { OrdersByDay } from "../../../packages/react/src/Box/examples/sticky-header";

const meta = { title: "Steps/Stacking", parameters: { layout: "fullscreen" } } satisfies Meta;

export default meta;

type Story = StoryObj;

/** What can be seen in the middle of something. */
const onTopOf = (el: Element) => {
  const { left, top, width, height } = el.getBoundingClientRect();
  return document.elementFromPoint(left + width / 2, top + height / 2)!;
};
/** The same for the page behind a dialog. It is `inert`, and the browser would look through it. Never in `waitFor`, which starts again at every change. */
const onTopOfBehind = (el: Element) => {
  const behind = [...document.querySelectorAll("[inert]")];
  for (const part of behind) part.removeAttribute("inert");
  const seen = onTopOf(el);
  for (const part of behind) part.setAttribute("inert", "");
  return seen;
};

/** The title of a section goes under the header, and both cover what scrolls by. */
export const HeaderOverSections: Story = {
  render: () => <OrdersByDay />,
  play: async ({ canvas }) => {
    const area = canvas.getByRole("group", { name: "Orders by day" }),
      header = canvas.getByRole("heading", { name: "Orders" }).parentElement!,
      day = canvas.getByRole("heading", { name: "Monday" }).parentElement!;
    area.scrollTop = 60;
    await waitFor(() => expect(Math.round(day.getBoundingClientRect().top)).toBe(Math.round(header.getBoundingClientRect().bottom)));
    await expect(day).toContainElement(onTopOf(day) as HTMLElement);
    // The end of its section pushes the title up, under the header.
    area.scrollTop += day.parentElement!.getBoundingClientRect().bottom - header.getBoundingClientRect().bottom - 10;
    await waitFor(() => expect(day.getBoundingClientRect().top).toBeLessThan(header.getBoundingClientRect().bottom - 10));
    await expect(header).toContainElement(onTopOf(header) as HTMLElement);
  },
};

// Messages outlive a story, so each has its own.
const bar = (zIndex: string | number, message: string) => (
  <Stack as="header" direction="row" bg="default" style={{ position: "sticky", top: 0, zIndex }}>
    <Dialog trigger={<Button>Rename</Button>} title="Rename project">
      <Select label="Color" options={[{ value: "red", label: "Red" }]} />
      <Button onPress={() => toast(message)}>Save</Button>
    </Dialog>
  </Stack>
);

const opens =
  (text: string): Story["play"] =>
  async ({ canvasElement, userEvent }) => {
    const header = canvasElement.querySelector("header")!;
    await userEvent.click(screen.getByRole("button", { name: "Rename" }));
    const dialog = await screen.findByRole("dialog");
    await expect(header.contains(onTopOfBehind(header))).toBe(false);
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    const message = await screen.findByText(text);
    await waitFor(() => expect(message.contains(onTopOf(message))).toBe(true));
    await userEvent.click(screen.getByRole("button", { name: /Color/ }));
    const option = await screen.findByRole("option", { name: "Red" });
    await waitFor(() => expect(option.contains(onTopOf(option))).toBe(true));
    await expect(dialog).toBeInTheDocument();
  };

/** A dialog covers the header of the page. A message covers the dialog, and a list opens over it. */
export const DialogOverHeader: Story = {
  render: () => (
    <Provider>
      {bar(core.zIndex.header, "Project saved")}
      <Toaster />
    </Provider>
  ),
  play: opens("Project saved"),
};

/** With `isolation: isolate` around the app, no number in it is too high. */
export const DialogOverAnyNumber: Story = {
  render: () => (
    <div style={{ isolation: "isolate" }}>
      <Provider>
        {bar(999999, "Name changed")}
        <Toaster />
      </Provider>
    </div>
  ),
  play: opens("Name changed"),
};
