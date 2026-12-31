import { ComboBox } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

const options = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer", isDisabled: true },
];

const names = () => screen.getAllByRole("option").map((o) => o.textContent);

testInput({ role: "combobox", sent: ["admin"], make: (props) => <ComboBox options={options} defaultValue="admin" {...props} /> });

test("shows what matches, and says when nothing does", async () => {
  render(<ComboBox label="Role" options={options} emptyMessage="No such role" />);
  await userEvent.type(screen.getByRole("combobox"), "ed");
  expect(names()).toEqual(["Editor"]);
  await userEvent.type(screen.getByRole("combobox"), "x");
  expect(screen.getByText("No such role")).toBeTruthy();
});

test("gives the value picked, and null once it is cleared", async () => {
  const onChange = vi.fn();
  render(<ComboBox label="Role" options={options} onChange={onChange} />);
  await userEvent.type(screen.getByRole("combobox"), "ed{ArrowDown}{Enter}");
  expect(onChange).toHaveBeenLastCalledWith("editor");
  await userEvent.clear(screen.getByRole("combobox"));
  expect(onChange).toHaveBeenLastCalledWith(null);
});
