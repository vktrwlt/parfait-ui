import { Heading } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("its size doesn't change its level", () => {
  render(
    <>
      <Heading level={2}>Plan</Heading>
      <Heading level={2} size="titleSmall">
        Small plan
      </Heading>
    </>,
  );
  const [plain, small] = screen.getAllByRole("heading", { level: 2 });
  expect(plain!.className).not.toBe(small!.className);
});
