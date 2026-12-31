import { Form } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { describe, expect, test } from "vitest";

interface Shared {
  label: string;
  description?: string;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  name?: string;
  defaultValue?: undefined;
}
interface Input {
  /** What it is for screen readers. */
  role: string;
  /** With a value. */
  make: (props: Shared) => ReactElement;
  /** What a form sends for that value. */
  sent: string[];
}

/** What a form would send. */
export const sentBy = (form: HTMLElement, name: string) => new FormData(form as HTMLFormElement).getAll(name);
export const inForm = (children: ReactNode) => render(<Form aria-label="Test">{children}</Form>);

/** What every input does the same. Its own test calls this. */
export function testInput({ role, make, sent }: Input) {
  describe("as every input", () => {
    test("is named by its label", () => {
      render(make({ label: "Role" }));
      expect(screen.getAllByRole(role, { name: /Role/ }).length).toBeGreaterThan(0);
    });

    test("has its help text read out", () => {
      render(make({ label: "Role", description: "You can change it later." }));
      const text = screen.getByText("You can change it later.");
      expect(document.querySelector(`[aria-describedby~="${text.id}"]`)).not.toBeNull();
    });

    test("shows its error only while it is wrong", () => {
      const { rerender } = render(make({ label: "Role", errorMessage: "Pick a role." }));
      expect(screen.queryByText("Pick a role.")).toBeNull();
      rerender(make({ label: "Role", errorMessage: "Pick a role.", isInvalid: true }));
      const text = screen.getByText("Pick a role.");
      expect(document.querySelector(`[aria-describedby~="${text.closest("[id]")!.id}"]`)).not.toBeNull();
    });

    test("sends its value in a form", () => {
      inForm(make({ label: "Role", name: "role" }));
      expect(sentBy(screen.getByRole("form"), "role")).toEqual(sent);
    });

    test("still sends its value when read-only", () => {
      inForm(make({ label: "Role", name: "role", isReadOnly: true }));
      expect(sentBy(screen.getByRole("form"), "role")).toEqual(sent);
      expect(document.querySelector("[data-readonly]")).not.toBeNull();
    });

    test("stops the form while it is required and empty, but never when read-only", () => {
      const empty = { label: "Role", name: "role", isRequired: true, defaultValue: undefined };
      const { unmount } = inForm(make(empty));
      expect(screen.getByRole<HTMLFormElement>("form").checkValidity()).toBe(false);
      unmount();
      inForm(make({ ...empty, isReadOnly: true }));
      expect(screen.getByRole<HTMLFormElement>("form").checkValidity()).toBe(true);
    });
  });
}
