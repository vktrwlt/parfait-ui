import { Meter } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("says how full it is, against its own limits", () => {
  render(<Meter label="Storage" value={30} maxValue={60} />);
  expect(screen.getByRole("meter", { name: "Storage" }).getAttribute("aria-valuetext")).toBe("50%");
});

test("your own words take the place of the number", () => {
  render(<Meter label="Seats" value={3} maxValue={5} valueLabel="3 of 5" />);
  expect(screen.getByText("3 of 5")).toBeTruthy();
});
