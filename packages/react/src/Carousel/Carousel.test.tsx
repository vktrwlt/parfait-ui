import { Carousel } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("has a name, and every slide is in it", () => {
  render(<Carousel aria-label="Photos" items={["One", "Two", "Three"]} />);
  expect(screen.getByRole("region", { name: "Photos" }).textContent).toMatch(/One.*Two.*Three/);
});
