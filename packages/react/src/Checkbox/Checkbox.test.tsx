import { Checkbox } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("turns on and off", async () => {
  const onChange = vi.fn();
  render(<Checkbox onChange={onChange}>Email me</Checkbox>);
  await userEvent.click(screen.getByText("Email me"));
  expect(screen.getByRole("checkbox", { name: "Email me", checked: true })).toBeTruthy();
  await userEvent.keyboard(" ");
  expect(onChange.mock.calls).toEqual([[true], [false]]);
});

test("stays as it is when its value is yours", async () => {
  const onChange = vi.fn();
  render(
    <Checkbox isSelected={false} onChange={onChange}>
      Email me
    </Checkbox>,
  );
  await userEvent.click(screen.getByRole("checkbox"));
  expect(onChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(screen.getByRole("checkbox", { checked: false })).toBeTruthy();
});

test.each([{ isDisabled: true }, { isReadOnly: true }])("can't be changed with %o", async (props) => {
  const onChange = vi.fn();
  render(
    <Checkbox {...props} onChange={onChange}>
      Email me
    </Checkbox>,
  );
  await userEvent.click(screen.getByText("Email me"));
  expect(onChange).not.toHaveBeenCalled();
});

test("is neither on nor off with isIndeterminate", () => {
  render(<Checkbox isIndeterminate>All</Checkbox>);
  expect(screen.getByRole<HTMLInputElement>("checkbox").indeterminate).toBe(true);
});
