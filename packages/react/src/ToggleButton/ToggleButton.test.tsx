import { ToggleButton } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("stays pressed", async () => {
  const onChange = vi.fn();
  render(<ToggleButton onChange={onChange}>Bold</ToggleButton>);
  await userEvent.click(screen.getByRole("button", { name: "Bold", pressed: false }));
  expect(screen.getByRole("button", { name: "Bold", pressed: true })).toBeTruthy();
  expect(onChange).toHaveBeenCalledExactlyOnceWith(true);
});
