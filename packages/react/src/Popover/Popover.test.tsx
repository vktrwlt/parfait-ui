import { Popover } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test } from "vitest";
import { open, trigger } from "../../tests/open.js";

test("opens on press and closes with Escape", async () => {
  render(
    <Popover trigger={trigger} aria-label="Filters">
      Pick some
    </Popover>,
  );
  await open();
  expect(screen.getByRole("dialog", { name: "Filters" }).textContent).toBe("Pick some");
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
});
