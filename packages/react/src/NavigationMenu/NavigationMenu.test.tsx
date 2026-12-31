import { NavigationMenu } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test } from "vitest";

test("shows its pages once opened", async () => {
  render(
    <NavigationMenu
      aria-label="Site"
      items={[
        { label: "Pricing", href: "/pricing" },
        { label: "Product", items: [{ label: "Boards", href: "/boards", description: "Plan work" }] },
      ]}
    />,
  );
  expect(screen.getByRole("link", { name: "Pricing" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: /Boards/ })).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Product" }));
  expect(screen.getByRole("link", { name: /Boards/ }).getAttribute("href")).toBe("/boards");
});
