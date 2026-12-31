import { Disclosure } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const items = [
  { value: "a", title: "One", content: "First" },
  { value: "b", title: "Two", content: "Second" },
];

const isOpen = (name: string) => screen.getByRole("button", { name }).getAttribute("aria-expanded") === "true";

test("opens and closes, and its title is a heading", async () => {
  const onExpandedChange = vi.fn();
  render(
    <Disclosure title="Details" level={2} onExpandedChange={onExpandedChange}>
      More
    </Disclosure>,
  );
  expect(screen.getByRole("heading", { level: 2, name: "Details" })).toBeTruthy();
  await userEvent.click(screen.getByRole("button"));
  expect(isOpen("Details")).toBe(true);
  await userEvent.keyboard("{Enter}");
  expect(onExpandedChange.mock.calls).toEqual([[true], [false]]);
});

test("a group keeps one open, unless several are allowed", async () => {
  const { unmount } = render(<Disclosure.Group items={items} defaultValue={["a"]} />);
  await userEvent.click(screen.getByRole("button", { name: "Two" }));
  expect([isOpen("One"), isOpen("Two")]).toEqual([false, true]);
  unmount();
  render(<Disclosure.Group items={items} defaultValue={["a"]} allowsMultipleExpanded />);
  await userEvent.click(screen.getByRole("button", { name: "Two" }));
  expect([isOpen("One"), isOpen("Two")]).toEqual([true, true]);
});
