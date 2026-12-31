import { Select } from "@parfait-ui/react";
import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

const options = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer", isDisabled: true },
];

testInput({ role: "button", sent: ["admin"], make: (props) => <Select options={options} defaultValue="admin" {...props} /> });

test("opens by keyboard, picks, closes and shows the pick", async () => {
  const onChange = vi.fn();
  render(<Select label="Role" options={options} onChange={onChange} />);
  expect(screen.getByRole("button").textContent).toContain("Choose one");
  await userEvent.tab();
  await userEvent.keyboard("{Enter}{ArrowDown}{Enter}");
  expect(onChange).toHaveBeenCalledExactlyOnceWith("editor");
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(screen.getByRole("button").textContent).toContain("Editor");
});

test("shows options under their titles", async () => {
  render(
    <Select
      label="Role"
      options={[
        { title: "Staff", options: options.slice(0, 2) },
        { title: "Guests", options: options.slice(2) },
      ]}
    />,
  );
  await userEvent.click(screen.getByRole("button"));
  expect(within(screen.getByRole("group", { name: "Staff" })).getAllByRole("option")).toHaveLength(2);
});

test("is text to read and copy when read-only, with nothing to open", () => {
  render(<Select label="Role" options={options} defaultValue="admin" isReadOnly />);
  expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Role" }).value).toBe("Admin");
  expect(screen.queryByRole("button")).toBeNull();
});
