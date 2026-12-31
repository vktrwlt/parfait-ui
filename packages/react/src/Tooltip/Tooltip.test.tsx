import { Tooltip } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test } from "vitest";
import { trigger } from "../../tests/open.js";

test("shows on keyboard focus and describes its button", async () => {
  render(<Tooltip trigger={trigger}>Opens the list</Tooltip>);
  await userEvent.tab();
  expect(screen.getByRole("tooltip").textContent).toBe("Opens the list");
  expect(screen.getByRole("button", { description: "Opens the list" })).toBeTruthy();
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("tooltip")).toBeNull();
});
