import { OtpField } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

testInput({ role: "textbox", sent: ["123456"], make: (props) => <OtpField defaultValue="123456" {...props} /> });

test("takes a pasted code with spaces and dashes, and says once when it is complete", async () => {
  const [onChange, onComplete] = [vi.fn(), vi.fn()];
  render(<OtpField label="Code" onChange={onChange} onComplete={onComplete} />);
  await userEvent.click(screen.getByRole("textbox"));
  await userEvent.paste("123 4-56");
  expect(onChange).toHaveBeenLastCalledWith("123456");
  await userEvent.keyboard("7");
  expect(onComplete).toHaveBeenCalledExactlyOnceWith("123456");
});

test("refuses letters, unless it allows them", async () => {
  const onChange = vi.fn();
  const { rerender } = render(<OtpField label="Code" length={4} onChange={onChange} />);
  await userEvent.type(screen.getByRole("textbox"), "a1");
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("1");
  rerender(<OtpField label="Code" length={4} allowsLetters onChange={onChange} />);
  await userEvent.type(screen.getByRole("textbox"), "b2c");
  expect(onChange).toHaveBeenLastCalledWith("1b2c");
});
