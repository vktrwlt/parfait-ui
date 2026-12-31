import { Skeleton } from "@parfait-ui/react";
import { render } from "@testing-library/react";
import { expect, test } from "vitest";

const slot = (name: string) => document.querySelector<HTMLElement>(`[data-slot="${name}"]`)!;

test("says nothing to screen readers", () => {
  render(<Skeleton lines={3} />);
  expect(slot("skeleton").closest("[aria-hidden=true]")).not.toBeNull();
});
