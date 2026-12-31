import { DatePicker } from "@parfait-ui/react";
import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { inForm, sentBy, testInput } from "../../tests/input.js";

testInput({ role: "group", sent: ["2026-12-24"], make: (props) => <DatePicker defaultValue="2026-12-24" {...props} /> });

test("a range sends both dates", () => {
  inForm(<DatePicker label="Trip" isRange startName="from" endName="to" defaultValue={{ start: "2026-12-24", end: "2026-12-31" }} />);
  const form = screen.getByRole("form");
  expect([...sentBy(form, "from"), ...sentBy(form, "to")]).toEqual(["2026-12-24", "2026-12-31"]);
});

const pick = async (...days: RegExp[]) => {
  await userEvent.click(screen.getByRole("button", { name: /Calendar/ }));
  await screen.findByRole("dialog");
  for (const day of days) await userEvent.click(screen.getByRole("button", { name: day }));
};

test("gives the day picked from the calendar, within its limits, and closes", async () => {
  const onChange = vi.fn();
  render(<DatePicker label="Due" defaultValue="2026-12-24" maxValue="2026-12-28" onChange={onChange} />);
  await pick(/December 29/, /December 25/);
  expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-12-25");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("gives the first and last day picked from the calendar, in order", async () => {
  const onChange = vi.fn();
  render(<DatePicker label="Trip" isRange defaultValue={{ start: "2026-12-01", end: "2026-12-02" }} onChange={onChange} />);
  await pick(/December 14/, /December 10/);
  expect(onChange).toHaveBeenLastCalledWith({ start: "2026-12-10", end: "2026-12-14" });
});
