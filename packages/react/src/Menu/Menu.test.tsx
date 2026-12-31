import { Menu } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { open, trigger } from "../../tests/open.js";

test("runs what is picked and closes", async () => {
  const [onRename, onDelete] = [vi.fn(), vi.fn()];
  render(<Menu trigger={trigger} items={[{ label: "Rename", onAction: onRename }, "separator", { label: "Delete", tone: "danger", onAction: onDelete }]} />);
  await open();
  await userEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
  expect(onDelete).toHaveBeenCalledOnce();
  expect(onRename).not.toHaveBeenCalled();
  expect(screen.queryByRole("menu")).toBeNull();
});

test("moves by keyboard, and skips what is off", async () => {
  const onAction = vi.fn();
  render(<Menu trigger={trigger} items={[{ label: "Rename" }, { label: "Copy", isDisabled: true }, { label: "Archive", onAction }]} />);
  await userEvent.tab();
  await userEvent.keyboard("{Enter}{ArrowDown}{Enter}");
  expect(onAction).toHaveBeenCalledOnce();
});

test("a group keeps a pick", async () => {
  const onChange = vi.fn();
  render(
    <Menu
      trigger={trigger}
      items={[
        {
          title: "Sort by",
          selectionMode: "single",
          defaultValue: ["name"],
          onChange,
          items: [
            { value: "name", label: "Name" },
            { value: "date", label: "Date" },
          ],
        },
      ]}
    />,
  );
  await open();
  expect(screen.getByRole("menuitemradio", { name: "Name", checked: true })).toBeTruthy();
  await userEvent.click(screen.getByRole("menuitemradio", { name: "Date" }));
  expect(onChange).toHaveBeenCalledExactlyOnceWith(["date"]);
});

test("an item with items opens a submenu", async () => {
  render(<Menu trigger={trigger} items={[{ label: "Share", items: [{ label: "By email" }] }]} />);
  await userEvent.tab();
  await userEvent.keyboard("{Enter}{ArrowRight}");
  expect(await screen.findByRole("menuitem", { name: "By email" })).toBeTruthy();
});
