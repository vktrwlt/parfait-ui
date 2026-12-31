import { RadioGroup } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

const options = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer", isDisabled: true },
];

testInput({ role: "radiogroup", sent: ["admin"], make: (props) => <RadioGroup options={options} defaultValue="admin" {...props} /> });

test("picks one of several, and arrow keys skip what is off", async () => {
  const onChange = vi.fn();
  render(<RadioGroup label="Role" options={options} defaultValue="editor" onChange={onChange} />);
  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}");
  expect(onChange).toHaveBeenCalledExactlyOnceWith("admin");
  expect(screen.getAllByRole("radio", { checked: true })).toHaveLength(1);
});

test("an option's own description belongs to it", () => {
  render(<RadioGroup label="Role" options={[{ value: "admin", label: "Admin", description: "Can do everything." }]} />);
  expect(screen.getByRole("radio", { name: "Admin", description: "Can do everything." })).toBeTruthy();
});
