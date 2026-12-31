import { TimeField } from "@parfait-ui/react";
import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

testInput({ role: "group", sent: ["14:30:00"], make: (props) => <TimeField defaultValue="14:30" {...props} /> });

test("gives plain text, and null once empty", async () => {
  const onChange = vi.fn();
  render(<TimeField label="Start" hourCycle={24} defaultValue="14:30" onChange={onChange} />);
  await userEvent.type(screen.getAllByRole("spinbutton")[0]!, "09");
  expect(onChange).toHaveBeenLastCalledWith("09:30");
  for (const part of screen.getAllByRole("spinbutton")) {
    await act(async () => part.focus());
    await userEvent.keyboard("{Backspace}{Backspace}");
  }
  expect(onChange).toHaveBeenLastCalledWith(null);
});
