import { AvatarGroup } from "@parfait-ui/react";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";

test("counts and names the ones past max", () => {
  render(<AvatarGroup aria-label="Reviewers" max={2} items={["Ada", "Bo", "Cy", "Di"].map((name) => ({ name }))} />);
  expect(within(screen.getByRole("group", { name: "Reviewers" })).getAllByRole("img")).toHaveLength(3);
  expect(screen.getByRole("img", { name: "+2: Cy, Di" }).textContent).toBe("+2");
});

test("stops counting at 99, but still says the exact number", () => {
  const items = ["Ada", "Bo", "Cy"].map((name) => ({ name }));
  const { rerender } = render(<AvatarGroup aria-label="Staff" items={items} total={102} />);
  expect(screen.getByRole("img", { name: "+99" }).textContent).toBe("+99");
  rerender(<AvatarGroup aria-label="Staff" items={items} total={1287} />);
  expect(screen.getByRole("img", { name: "+1,284" }).textContent).toBe("99+");
  rerender(<AvatarGroup aria-label="Staff" items={items} total={2} />);
  expect(screen.getAllByRole("img")).toHaveLength(3);
});

test("doesn't read out more than ten names", () => {
  render(<AvatarGroup aria-label="Staff" max={1} items={Array.from({ length: 12 }, (_, i) => ({ name: `Person ${i}` }))} />);
  expect(screen.getByRole("img", { name: "+11" })).toBeTruthy();
});
