import { ContextMenu } from "@parfait-ui/react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("a right click opens the menu", async () => {
  const onAction = vi.fn();
  render(
    <ContextMenu aria-label="File" items={[{ label: "Rename", onAction }]}>
      <p>report.pdf</p>
    </ContextMenu>,
  );
  expect(screen.queryByRole("menu")).toBeNull();
  fireEvent.contextMenu(screen.getByText("report.pdf"));
  await userEvent.click(await screen.findByRole("menuitem", { name: "Rename" }));
  expect(onAction).toHaveBeenCalledOnce();
});

test("a second right click moves the menu, and one beside the area closes it", async () => {
  render(
    <ContextMenu aria-label="File" items={[{ label: "Rename" }]}>
      <p>report.pdf</p>
    </ContextMenu>,
  );
  const area = document.querySelector('[data-slot="context-menu"]')!;
  area.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100);
  document.elementFromPoint = () => screen.getByText("report.pdf");
  fireEvent.contextMenu(screen.getByText("report.pdf"), { clientX: 10, clientY: 10 });
  await screen.findByRole("menu");
  // While it is open, the page behind takes no clicks.
  expect(fireEvent.contextMenu(document.body, { clientX: 50, clientY: 50 })).toBe(false);
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  await screen.findByRole("menu");
  expect(fireEvent.contextMenu(document.body, { clientX: 500, clientY: 50 })).toBe(true);
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
});
