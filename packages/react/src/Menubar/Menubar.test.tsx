import { Menubar } from "@parfait-ui/react";
import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const bar = (
  <Menubar
    aria-label="App"
    items={[
      { label: "File", items: [{ label: "New" }] },
      { label: "Edit", items: [{ label: "Undo" }] },
      { label: "View", items: [{ label: "Zoom" }] },
    ]}
  />
);

test("opens each menu", async () => {
  const onAction = vi.fn();
  render(
    <Menubar
      aria-label="App"
      items={[
        { label: "File", items: [{ label: "New" }] },
        { label: "Edit", items: [{ label: "Undo", onAction }] },
      ]}
    />,
  );
  expect(screen.getByRole("toolbar", { name: "App" })).toBeTruthy();
  await userEvent.click(screen.getByRole("button", { name: "Edit" }));
  await userEvent.click(await screen.findByRole("menuitem", { name: "Undo" }));
  expect(onAction).toHaveBeenCalledOnce();
});

test("left and right go to the next menu, and around", async () => {
  render(bar);
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await screen.findByRole("menuitem", { name: "New" });
  await userEvent.keyboard("{ArrowRight}");
  await screen.findByRole("menuitem", { name: "Undo" });
  expect(screen.queryByRole("menuitem", { name: "New" })).toBeNull();
  await userEvent.keyboard("{ArrowLeft}");
  await screen.findByRole("menuitem", { name: "New" });
  await userEvent.keyboard("{ArrowLeft}");
  await screen.findByRole("menuitem", { name: "Zoom" });
});

test("once a menu is open, pointing at another opens that, and a press on the page closes it", async () => {
  render(
    <>
      {bar}
      <p>Page</p>
    </>,
  );
  await userEvent.hover(screen.getByRole("button", { name: "Edit" }));
  expect(screen.queryByRole("menu")).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "File" }));
  await screen.findByRole("menuitem", { name: "New" });
  await userEvent.hover(document.querySelectorAll('[data-slot="menubar-menu"]')[2]!);
  await screen.findByRole("menuitem", { name: "Zoom" });
  await userEvent.click(screen.getByText("Page"));
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
});
