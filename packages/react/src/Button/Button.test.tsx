import { Button } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("runs on press, by mouse and by keyboard", async () => {
  const onPress = vi.fn();
  render(<Button onPress={onPress}>Save</Button>);
  await userEvent.click(screen.getByRole("button", { name: "Save" }));
  await userEvent.keyboard("{Enter} ");
  expect(onPress).toHaveBeenCalledTimes(3);
});

test("a disabled one doesn't run, and neither does one that waits", async () => {
  const onPress = vi.fn();
  render(
    <>
      <Button isDisabled onPress={onPress}>
        Save
      </Button>
      <Button isPending pendingLabel="Sending" onPress={onPress}>
        Send
      </Button>
    </>,
  );
  for (const button of screen.getAllByRole("button")) await userEvent.click(button);
  expect(onPress).not.toHaveBeenCalled();
  // It keeps its words, so nothing jumps.
  expect(screen.getByRole("button", { name: /Send/ }).textContent).toContain("Send");
  expect(screen.getByLabelText("Sending")).toBeTruthy();
});
