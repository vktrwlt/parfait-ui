import { Breadcrumbs } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("the last one is the page you are on", () => {
  render(<Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: "Website" }]} />);
  expect(screen.getByRole("link", { name: "Projects" }).getAttribute("href")).toBe("/projects");
  expect(document.querySelector('[aria-current="page"]')?.textContent).toBe("Website");
});
