import { TagGroup } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const items = [
  { value: "open", label: "Open" },
  { value: "mine", label: "Mine" },
];

test("gives the tag to remove, by its button or the Delete key", async () => {
  const onRemove = vi.fn();
  render(<TagGroup label="Filters" items={items} onRemove={onRemove} />);
  await userEvent.click(screen.getAllByRole("button")[1]!);
  screen.getByRole("row", { name: "Open" }).focus();
  await userEvent.keyboard("{Delete}");
  expect(onRemove.mock.calls).toEqual([["mine"], ["open"]]);
});

test("has no buttons without onRemove, and says when it is empty", () => {
  const { rerender } = render(<TagGroup label="Filters" items={items} />);
  expect(screen.queryByRole("button")).toBeNull();
  rerender(<TagGroup label="Filters" items={[]} emptyMessage="No filters" />);
  expect(screen.getByText("No filters")).toBeTruthy();
});
