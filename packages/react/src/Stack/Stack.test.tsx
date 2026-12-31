import { Stack } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { testLayout } from "../../tests/layout.js";

testLayout(Stack);

test("a gap can change with the screen", () => {
  render(
    <>
      <Stack data-testid="one" gap="inline" />
      <Stack data-testid="two" gap={{ base: "inline", md: "section" }} />
    </>,
  );
  expect(screen.getByTestId("two").className.split(" ").length).toBeGreaterThan(screen.getByTestId("one").className.split(" ").length);
});
