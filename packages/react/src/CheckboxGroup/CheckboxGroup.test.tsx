import { CheckboxGroup } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

const options = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer", isDisabled: true },
];

testInput({ role: "group", sent: ["admin", "editor"], make: (props) => <CheckboxGroup options={options} defaultValue={["admin", "editor"]} {...props} /> });

test("gives every value ticked", async () => {
  const onChange = vi.fn();
  render(<CheckboxGroup label="Roles" options={options} defaultValue={["editor"]} onChange={onChange} />);
  await userEvent.click(screen.getByRole("checkbox", { name: "Admin" }));
  expect([...onChange.mock.lastCall![0]].sort()).toEqual(["admin", "editor"]);
});
