import { Command } from "@parfait-ui/react";
import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { open, trigger } from "../../tests/open.js";

test("finds as you type, and runs with Enter", async () => {
  const [onNew, onInvite] = [vi.fn(), vi.fn()];
  render(
    <Command
      aria-label="Commands"
      emptyMessage="Nothing found"
      items={[
        { label: "New project", onAction: onNew },
        { label: "Invite people", onAction: onInvite },
      ]}
    />,
  );
  await userEvent.type(screen.getByRole("searchbox"), "inv");
  expect(screen.queryByText("New project")).toBeNull();
  await userEvent.keyboard("{Enter}");
  expect(onInvite).toHaveBeenCalledOnce();
  await userEvent.type(screen.getByRole("searchbox"), "zzz");
  expect(screen.getByText("Nothing found")).toBeTruthy();
});

test.each([
  ["every command matches", "o"],
  ["a letter was deleted and typed again", "inx{Backspace}{Backspace}n"],
])("Enter runs the first match when %s", async (_, keys) => {
  const ran = vi.fn();
  render(<Command aria-label="Commands" items={["Open project", "Invite someone"].map((label) => ({ label, onAction: () => ran(label) }))} />);
  const search = screen.getByRole("searchbox");
  await userEvent.type(search, keys);
  await waitFor(() => expect(search.getAttribute("aria-activedescendant")).toBe(document.querySelector("[data-focused]")!.id));
  await userEvent.keyboard("{Enter}");
  expect(ran).toHaveBeenCalledExactlyOnceWith(screen.getAllByRole("menuitem")[0]!.textContent);
});

test("Command.Dialog opens with its shortcut or its button, and closes once something runs", async () => {
  const [onAction, onOpenChange] = [vi.fn(), vi.fn()];
  render(
    <Command.Dialog
      aria-label="Commands"
      shortcut="k"
      trigger={trigger}
      onOpenChange={onOpenChange}
      items={[{ label: "New project", onAction }, { label: "Invite people" }]}
    />,
  );
  await userEvent.keyboard("k{Control>}{Shift>}k{/Shift}{/Control}");
  expect(screen.queryByRole("dialog")).toBeNull();
  await userEvent.keyboard("{Control>}k{/Control}");
  await screen.findByRole("dialog");
  expect(document.activeElement).toBe(screen.getByRole("searchbox"));
  await userEvent.keyboard("{Meta>}k{/Meta}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await open();
  await userEvent.type(await screen.findByRole("searchbox"), "new{Enter}");
  expect(onAction).toHaveBeenCalledOnce();
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(onOpenChange.mock.calls.flat()).toEqual([true, false, true, false]);
});
