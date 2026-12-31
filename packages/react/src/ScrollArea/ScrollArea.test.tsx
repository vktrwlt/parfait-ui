import { ScrollArea } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

const slot = (name: string) => document.querySelector<HTMLElement>(`[data-slot="${name}"]`)!;

test("is a stop for the keyboard only when it scrolls", () => {
  const { unmount } = render(<ScrollArea aria-label="Notes">Short</ScrollArea>);
  expect(slot("scroll-area").hasAttribute("tabindex")).toBe(false);
  unmount();
  const tall = vi.spyOn(Element.prototype, "scrollHeight", "get").mockReturnValue(900);
  render(<ScrollArea aria-label="Notes">Long</ScrollArea>);
  expect(screen.getByRole("group", { name: "Notes" }).tabIndex).toBe(0);
  tall.mockRestore();
});
