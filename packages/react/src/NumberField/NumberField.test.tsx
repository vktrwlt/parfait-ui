import { NumberField } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

testInput({ role: "textbox", sent: ["3"], make: (props) => <NumberField defaultValue={3} {...props} /> });

test("steps with its buttons and keys, and keeps to its limits", async () => {
  const onChange = vi.fn();
  render(<NumberField label="Seats" defaultValue={4} minValue={1} maxValue={5} onChange={onChange} />);
  await userEvent.click(screen.getByRole("button", { name: /Increase/ }));
  expect(onChange).toHaveBeenLastCalledWith(5);
  expect(screen.getByRole<HTMLButtonElement>("button", { name: /Increase/ }).disabled).toBe(true);
  await userEvent.type(screen.getByRole("textbox"), "{ArrowDown}");
  expect(onChange).toHaveBeenLastCalledWith(4);
});
