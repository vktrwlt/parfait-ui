import { Toaster, toast } from "@parfait-ui/react";
import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

afterEach(() => vi.useRealTimers());

const wait = (seconds: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(seconds * 1000);
  });

test("a message goes away after 6 seconds", async () => {
  vi.useFakeTimers();
  render(<Toaster />);
  await act(async () => {
    toast("Project saved", { description: "Just now" });
  });
  expect(screen.getByRole("alertdialog", { name: "Project saved" }).textContent).toContain("Just now");
  await wait(5);
  expect(screen.queryByText("Project saved")).not.toBeNull();
  await wait(2);
  expect(screen.queryByText("Project saved")).toBeNull();
});

test("one about a problem stays until it is closed", async () => {
  vi.useFakeTimers();
  render(<Toaster />);
  let close = () => {};
  await act(async () => {
    close = toast("Couldn't save", { tone: "danger" });
  });
  await wait(60);
  expect(screen.queryByText("Couldn't save")).not.toBeNull();
  await act(async () => close());
  expect(screen.queryByText("Couldn't save")).toBeNull();
});

test("its action runs once and closes it", async () => {
  const onPress = vi.fn();
  render(<Toaster />);
  await act(async () => {
    toast("Deleted", { action: { label: "Undo", onPress } });
  });
  await userEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(onPress).toHaveBeenCalledOnce();
  expect(screen.queryByText("Deleted")).toBeNull();
});
