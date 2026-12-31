import { SearchField } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

testInput({ role: "searchbox", sent: ["Ada"], make: (props) => <SearchField defaultValue="Ada" {...props} /> });

test("clears with Escape, and sends with Enter", async () => {
  const [onChange, onClear, onSubmit] = [vi.fn(), vi.fn(), vi.fn()];
  render(<SearchField label="Search" onChange={onChange} onClear={onClear} onSubmit={onSubmit} />);
  await userEvent.type(screen.getByRole("searchbox"), "ada{Enter}");
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith("ada");
  await userEvent.keyboard("{Escape}");
  expect(onClear).toHaveBeenCalledOnce();
  expect(onChange).toHaveBeenLastCalledWith("");
});
