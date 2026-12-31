import { List } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("is numbered for screen readers too", () => {
  const { rerender } = render(<List items={["One", "Two"]} />);
  expect(screen.getByRole("list").tagName).toBe("UL");
  rerender(<List items={["One", "Two"]} marker="number" />);
  expect(screen.getByRole("list").tagName).toBe("OL");
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});
