import { Tabs } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const items = [
  { value: "all", label: "All", content: "Everything" },
  { value: "off", label: "Off", content: "Nothing", isDisabled: true },
  { value: "mine", label: "Mine", content: "Only mine" },
];

test("arrow keys open the next one, and skip what is off", async () => {
  const onChange = vi.fn();
  render(<Tabs aria-label="Projects" items={items} onChange={onChange} />);
  expect(screen.getByRole("tabpanel", { name: "All" }).textContent).toBe("Everything");
  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");
  expect(onChange).toHaveBeenLastCalledWith("mine");
  expect(screen.getByRole("tabpanel", { name: "Mine" }).textContent).toBe("Only mine");
});

test("starts at defaultValue", () => {
  render(<Tabs aria-label="Projects" items={items} defaultValue="mine" />);
  expect(screen.getByRole("tab", { name: "Mine", selected: true })).toBeTruthy();
});
