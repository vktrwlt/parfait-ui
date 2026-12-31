import { Alert, Button } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("only a problem interrupts", () => {
  const { rerender } = render(
    <Alert title="Couldn't save" tone="danger" actions={<Button>Try again</Button>}>
      Check your connection.
    </Alert>,
  );
  expect(screen.getByRole("alert").textContent).toContain("Check your connection.");
  expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
  rerender(<Alert title="New version" tone="info" />);
  expect(screen.queryByRole("alert")).toBeNull();
  expect(screen.getByText("New version")).toBeTruthy();
});
