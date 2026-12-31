import { Calendar } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const day = (name: RegExp) => screen.getByRole("button", { name });

test("gives a day as plain text", async () => {
  const onChange = vi.fn();
  render(<Calendar aria-label="Due" defaultValue="2026-12-24" onChange={onChange} />);
  await userEvent.click(day(/December 10, 2026/));
  expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-12-10");
});

test("gives the first and last day of a range, in order", async () => {
  const onChange = vi.fn();
  render(<Calendar aria-label="Trip" isRange defaultValue={{ start: "2026-12-01", end: "2026-12-02" }} onChange={onChange} />);
  await userEvent.click(screen.getAllByRole("button", { name: /December 20, 2026/ })[0]!);
  await userEvent.click(screen.getAllByRole("button", { name: /December 15, 2026/ })[0]!);
  expect(onChange).toHaveBeenCalledExactlyOnceWith({ start: "2026-12-15", end: "2026-12-20" });
});

test("refuses days outside its limits, and those you rule out", async () => {
  const onChange = vi.fn();
  render(<Calendar aria-label="Due" defaultValue="2026-12-24" minValue="2026-12-05" isDateUnavailable={(date) => date === "2026-12-25"} onChange={onChange} />);
  for (const name of [/December 4, 2026/, /December 25, 2026/]) await userEvent.click(day(name));
  expect(onChange).not.toHaveBeenCalled();
});
