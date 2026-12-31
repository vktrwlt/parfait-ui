import { CodeBlock } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("copies the code as it is, and says so for a moment", async () => {
  const user = userEvent.setup();
  render(<CodeBlock code={"pnpm install\npnpm build\n"} hasLineNumbers />);
  await user.click(screen.getByRole("button", { name: "Copy" }));
  expect(await navigator.clipboard.readText()).toBe("pnpm install\npnpm build\n");
  expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
});

test("says when copying isn't allowed", async () => {
  const user = userEvent.setup();
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("no"));
  render(<CodeBlock code="pnpm install" />);
  await user.click(screen.getByRole("button", { name: "Copy" }));
  expect(screen.getByRole("button", { name: "Couldn't copy" })).toBeTruthy();
});

test("marks added, removed and pointed out lines", () => {
  render(<CodeBlock code={"-old\n+new\nsame\nlook"} isDiff highlightedLines={[4]} />);
  expect([...document.querySelectorAll("pre code")].map((line) => line.getAttribute("data-kind"))).toEqual(["removed", "added", null, "highlighted"]);
});
