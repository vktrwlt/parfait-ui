import { Kbd } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("is marked as a key", () => {
  render(<Kbd>Esc</Kbd>);
  expect(screen.getByText("Esc").tagName).toBe("KBD");
});
