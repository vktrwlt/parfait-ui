import { ToggleGroup } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const options = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer", isDisabled: true },
];

test("lets go of the other one, unless several are allowed", async () => {
  const onChange = vi.fn();
  const { unmount } = render(<ToggleGroup aria-label="View" options={options} defaultValue={["admin"]} onChange={onChange} />);
  await userEvent.click(screen.getByText("Editor"));
  expect(onChange).toHaveBeenLastCalledWith(["editor"]);
  unmount();
  render(<ToggleGroup aria-label="View" allowsMultiple options={options} defaultValue={["admin"]} onChange={onChange} />);
  await userEvent.click(screen.getByText("Editor"));
  expect(onChange).toHaveBeenLastCalledWith(["admin", "editor"]);
});

test("one always stays pressed with isRequired", async () => {
  render(<ToggleGroup aria-label="View" isRequired options={options} defaultValue={["admin"]} />);
  await userEvent.click(screen.getByText("Admin"));
  expect(screen.getByRole("radio", { name: "Admin", checked: true })).toBeTruthy();
});

test("an icon alone still has its name", () => {
  render(<ToggleGroup aria-label="Align" isIconOnly options={[{ value: "left", label: "Left", icon: <svg /> }]} />);
  expect(screen.getByRole("radio", { name: "Left" })).toBeTruthy();
});
