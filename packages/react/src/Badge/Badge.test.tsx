import { Badge } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("is only text", () => {
  render(<Badge tone="success">Paid</Badge>);
  expect(screen.getByText("Paid").closest("button, a")).toBeNull();
});
