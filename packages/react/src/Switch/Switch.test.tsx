import { Switch } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("turns on and off", async () => {
  const onChange = vi.fn();
  render(<Switch onChange={onChange}>Email me</Switch>);
  await userEvent.click(screen.getByText("Email me"));
  expect(screen.getByRole("switch", { name: "Email me", checked: true })).toBeTruthy();
  await userEvent.keyboard(" ");
  expect(onChange.mock.calls).toEqual([[true], [false]]);
});
