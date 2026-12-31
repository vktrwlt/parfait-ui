import type { Box, Card, Grid, Stack } from "@parfait-ui/react";
import type { Token } from "@parfait-ui/react/tokens";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

/** What Box, Card, Grid and Stack do the same. */
export function testLayout(Component: typeof Box | typeof Card | typeof Grid | typeof Stack) {
  test("is the element you ask for, and passes the rest on", () => {
    render(
      <Component as="section" aria-label="Billing" id="billing" className="mine" padding={4}>
        Text
      </Component>,
    );
    const element = screen.getByRole("region", { name: "Billing" });
    expect(element.id).toBe("billing");
    expect(element.classList.contains("mine")).toBe(true);
    // A style prop is a class, never an attribute.
    expect(element.hasAttribute("padding")).toBe(false);
  });

  const own = "light-dark(#e0edff, #10204a)" as Token<"bg">;
  const box = (props: object) => {
    const { container, unmount } = render(<Component {...props} />);
    const element = container.firstElementChild as HTMLElement;
    const found = { classes: [...element.classList], names: element.getAttributeNames(), style: element.getAttribute("style") ?? "" };
    unmount();
    return found;
  };

  test("takes a look for each state, never as an attribute", () => {
    const plain = box({}).classes;
    for (const state of ["_hover", "_focusWithin", "_focusVisible", "_active"]) {
      const { classes, names, style } = box({ [state]: { bg: "subtle", border: "accent" } });
      expect(names).not.toContain(state);
      expect(classes.length).toBeGreaterThan(plain.length);
      // Both are variables that the class reads, so the look at rest stays as it is.
      expect(style).toContain("var(--parfait-bg-subtle)");
      expect(style).toContain("var(--parfait-border-accent)");
      expect(style).not.toMatch(/background|border-color/);
    }
  });

  test("takes a color of the app in a state, and at rest without hiding the state", () => {
    const { style } = box({ bg: own, _hover: { bg: "subtle" } });
    expect(style).toContain(own);
    // As a style of the element it would win over every state.
    expect(style).not.toContain("background");
    expect(box({ _hover: { bg: own } }).style).toContain(own);
  });

  test("a state that is left out does nothing", () => expect(box({ _hover: undefined })).toEqual(box({})));
}
