import { Image } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("has its description", () => {
  render(<Image src="/office.png" alt="Our office" />);
  expect(screen.getByRole("img", { name: "Our office" })).toBeTruthy();
});
