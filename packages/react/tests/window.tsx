import { Button, type Dialog, type Drawer } from "@parfait-ui/react";
import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { open, trigger } from "./open.js";

/** What Dialog and Drawer do the same. */
export function testWindow(Component: typeof Dialog | typeof Drawer) {
  test("is named by its title, closes with Escape, and gives the focus back", async () => {
    const onOpenChange = vi.fn();
    render(
      <Component trigger={trigger} title="Delete project?" onOpenChange={onOpenChange}>
        It can't be undone.
      </Component>,
    );
    await open();
    expect(screen.getByRole("dialog", { name: "Delete project?" }).textContent).toContain("It can't be undone.");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Open" })));
  });

  test('a button with slot="close" closes it, and others don\'t', async () => {
    render(
      <Component
        trigger={trigger}
        title="Rename"
        actions={
          <>
            <Button slot="close">Cancel</Button>
            <Button>Apply</Button>
          </>
        }
      />,
    );
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("opens and closes when that is yours", () => {
    const { rerender } = render(<Component title="Rename" isOpen={false} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    rerender(<Component title="Rename" isOpen />);
    expect(screen.getByRole("dialog", { name: "Rename" })).toBeTruthy();
  });

  test("with onSubmit, its button sends a form", async () => {
    const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(<Component title="Rename" isOpen onSubmit={onSubmit} actions={<Button type="submit">Save</Button>} />);
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });
}
