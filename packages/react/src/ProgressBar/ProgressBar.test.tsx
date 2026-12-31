import { ProgressBar } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("says how far along it is", () => {
  render(<ProgressBar label="Upload" value={25} />);
  expect(screen.getByRole("progressbar", { name: "Upload" }).getAttribute("aria-valuetext")).toBe("25%");
});

test("an unknown length has no number", () => {
  render(<ProgressBar label="Import" isIndeterminate />);
  expect(screen.getByRole("progressbar").hasAttribute("aria-valuenow")).toBe(false);
});
