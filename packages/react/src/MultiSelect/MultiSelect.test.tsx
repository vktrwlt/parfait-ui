import { MultiSelect } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

const options = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer", isDisabled: true },
];

testInput({ role: "button", sent: ["admin", "editor"], make: (props) => <MultiSelect options={options} defaultValue={["admin", "editor"]} {...props} /> });

test("stays open while picking, and gives all of them", async () => {
  const onChange = vi.fn();
  render(<MultiSelect label="Roles" options={options} onChange={onChange} />);
  expect(screen.getByRole("button").textContent).toContain("Choose any");
  await userEvent.click(screen.getByRole("button"));
  await userEvent.click(screen.getByRole("option", { name: "Admin" }));
  await userEvent.click(screen.getByRole("option", { name: "Editor" }));
  expect(onChange).toHaveBeenLastCalledWith(["admin", "editor"]);
  expect(screen.getByRole("listbox")).toBeTruthy();
});
