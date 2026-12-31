import { Spinner } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("says that it is loading", () => {
  render(<Spinner />);
  expect(screen.getByRole("progressbar", { name: "Loading" })).toBeTruthy();
});
