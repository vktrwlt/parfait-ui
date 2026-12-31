import { Separator } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("says which way it goes", () => {
  render(<Separator orientation="vertical" />);
  expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("vertical");
});
