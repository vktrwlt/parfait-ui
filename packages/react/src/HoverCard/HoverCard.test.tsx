import { HoverCard, Link } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("shows its content while open", () => {
  render(
    <HoverCard isOpen trigger={<Link href="/ada">Ada</Link>}>
      Engineer
    </HoverCard>,
  );
  expect(screen.getByText("Engineer")).toBeTruthy();
});
