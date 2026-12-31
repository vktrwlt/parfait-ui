import { Avatar, Button } from "@parfait-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test.each([
  ["Ada Lovelace", "AL"],
  ["Ada", "A"],
])("%s without a picture is %s", (name, letters) => {
  render(<Avatar name={name} />);
  expect(screen.getByRole("img", { name }).textContent).toBe(letters);
});

test("shows the letters when the picture doesn't load", () => {
  render(<Avatar name="Ada Lovelace" src="/gone.png" />);
  fireEvent.error(document.querySelector("img")!);
  expect(screen.getByText("AL")).toBeTruthy();
});

test("a button is also named by the letters it shows, for people who say what they see", () => {
  const { rerender } = render(
    <Button aria-label="Your account, Sam Rivera">
      <Avatar name="Sam Rivera" isDecorative />
    </Button>,
  );
  screen.getByRole("button", { name: "Your account, Sam Rivera, SR" });

  // A picture shows no letters, until it can't be loaded.
  rerender(
    <Button aria-label="Your account, Sam Rivera">
      <Avatar name="Sam Rivera" src="/gone.png" isDecorative />
    </Button>,
  );
  screen.getByRole("button", { name: "Your account, Sam Rivera" });
  fireEvent.error(document.querySelector("img")!);
  screen.getByRole("button", { name: "Your account, Sam Rivera, SR" });
});

test("letters that the name has already aren't added", () => {
  render(
    <Button aria-label="SR, your account">
      <Avatar name="Sam Rivera" isDecorative />
    </Button>,
  );
  screen.getByRole("button", { name: "SR, your account" });
});
