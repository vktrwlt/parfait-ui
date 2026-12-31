import { Link } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("goes somewhere, unless it is off", () => {
  const { rerender } = render(<Link href="/help">Help</Link>);
  expect(screen.getByRole("link", { name: "Help" }).getAttribute("href")).toBe("/help");
  rerender(
    <Link href="/help" isDisabled>
      Help
    </Link>,
  );
  expect(screen.getByRole("link", { name: "Help" }).getAttribute("aria-disabled")).toBe("true");
});
