import { Pagination } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const shown = () =>
  screen
    .getAllByRole("listitem")
    .map((item) => item.textContent)
    .filter(Boolean)
    .join(" ");

test.each([
  [1, 3, "1 2 3"],
  [1, 20, "1 2 3 4 5 … 20"],
  [10, 20, "1 … 9 10 11 … 20"],
  [20, 20, "1 … 16 17 18 19 20"],
])("page %i of %i shows %s", (page, pageCount, expected) => {
  render(<Pagination page={page} pageCount={pageCount} />);
  expect(shown()).toBe(expected);
});

test("gives the page to show, and stops at the ends", async () => {
  const onChange = vi.fn();
  render(<Pagination page={1} pageCount={3} onChange={onChange} />);
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Previous page" }).disabled).toBe(true);
  await userEvent.click(screen.getByRole("button", { name: "Page 1" }));
  expect(onChange).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole("button", { name: "Next page" }));
  await userEvent.click(screen.getByRole("button", { name: "Page 3" }));
  expect(onChange.mock.calls).toEqual([[2], [3]]);
});

test("makes links with getHref", () => {
  render(<Pagination page={2} pageCount={3} getHref={(page) => `?page=${page}`} />);
  expect(screen.getByRole("link", { name: "Next page" }).getAttribute("href")).toBe("?page=3");
  expect(screen.getByRole("link", { name: "Page 2" }).getAttribute("aria-current")).toBe("page");
});
