import { DataTable, Empty, Button } from "@parfait-ui/react";
import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { rows, table } from "../../tests/projects.js";

const names = () => screen.getAllByRole("rowheader").map((cell) => cell.textContent);

test("sorts numbers inside words as numbers, and turns around on a second press", async () => {
  render(<DataTable {...table} />);
  await userEvent.click(screen.getByRole("button", { name: "Name" }));
  expect(names()).toEqual(["Café app", "Website 9", "Website 10"]);
  expect(screen.getByRole("columnheader", { name: "Name" }).getAttribute("aria-sort")).toBe("ascending");
  await userEvent.click(screen.getByRole("button", { name: "Name" }));
  expect(names()).toEqual(["Website 10", "Website 9", "Café app"]);
});

test("rows without a value stay last, both ways", async () => {
  render(<DataTable {...table} defaultSort={{ column: "seats", direction: "ascending" }} />);
  expect(names()).toEqual(["Café app", "Website 10", "Website 9"]);
  await userEvent.click(screen.getByRole("button", { name: "Seats" }));
  expect(names()).toEqual(["Website 10", "Café app", "Website 9"]);
});

test.each([
  ["cafe", ["Café app"]],
  ["1250", ["Website 10"]],
  ["1,250", ["Website 10"]],
  ["2026-01-05", ["Website 9"]],
])("finds %s", async (typed, expected) => {
  render(<DataTable {...table} searchLabel="Search projects" />);
  await userEvent.type(screen.getByRole("searchbox"), typed);
  expect(names()).toEqual(expected);
  expect(screen.getByRole("status").textContent).toBe("1 row");
});

test.each(["49.90", "49.9", "€49.90"])("finds money by %s", async (typed) => {
  const formatOptions = { style: "currency", currency: "EUR" } as const;
  const prices = [
    { id: "a", price: 1234.5 },
    { id: "b", price: 49.9 },
    { id: "c", price: 7 },
  ];
  render(
    <DataTable
      aria-label="Prices"
      rows={prices}
      getKey={(p) => p.id}
      columns={[
        { id: "id", title: "Name", value: (p) => p.id, isRowHeader: true },
        { id: "price", title: "Price", value: (p) => p.price, formatOptions },
      ]}
      defaultSort={{ column: "price", direction: "ascending" }}
      searchLabel="Search prices"
    />,
  );
  expect(screen.getAllByRole("cell").map((cell) => cell.textContent)).toEqual(["€7.00", "€49.90", "€1,234.50"]);
  await userEvent.type(screen.getByRole("searchbox"), typed);
  expect(names()).toEqual(["b"]);
  await userEvent.clear(screen.getByRole("searchbox"));
  await userEvent.type(screen.getByRole("searchbox"), "1234.50");
  expect(names()).toEqual(["a"]);
});

test("says when nothing matches, and goes back to the first page while searching", async () => {
  render(<DataTable {...table} searchLabel="Search projects" pageSize={2} />);
  await userEvent.click(screen.getByRole("button", { name: "Next page" }));
  expect(names()).toEqual(["Café app"]);
  await userEvent.type(screen.getByRole("searchbox"), "web");
  expect(names()).toEqual(["Website 10", "Website 9"]);
  await userEvent.type(screen.getByRole("searchbox"), "zzz");
  expect(screen.getByText("No matches for “webzzz”")).toBeTruthy();
  expect(screen.getByRole("status").textContent).toBe("0 rows");
});

test("helps on when nothing matches, and goes back to the search box", async () => {
  render(<DataTable {...table} searchLabel="Search projects" searchHelp="Search by name." />);
  await userEvent.type(screen.getByRole("searchbox"), "zzz");
  expect(screen.getByText("Search by name.")).toBeTruthy();
  await userEvent.click(screen.getByText("Clear search"));
  expect(names()).toHaveLength(3);
  expect(screen.queryByText("Search by name.")).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole("searchbox"));
});

test("shows the search and the page it is given, and only asks for others", async () => {
  const [onSearchChange, onPageChange] = [vi.fn(), vi.fn()];
  const handlers = { onSearchChange, onPageChange };
  const { rerender } = render(
    <DataTable
      {...table}
      {...handlers}
      searchLabel="Search projects"
      search="web"
      defaultSort={{ column: "name", direction: "ascending" }}
      pageSize={1}
      page={2}
    />,
  );
  expect(names()).toEqual(["Website 10"]);
  await userEvent.click(screen.getByRole("button", { name: "Previous page" }));
  expect(onPageChange).toHaveBeenLastCalledWith(1);
  onPageChange.mockClear();
  await userEvent.type(screen.getByRole("searchbox"), "s");
  expect(onSearchChange).toHaveBeenLastCalledWith("webs");
  expect(onPageChange).toHaveBeenLastCalledWith(1);
  expect(names()).toEqual(["Website 10"]);
  rerender(<DataTable {...table} {...handlers} search="cafe" />);
  expect(names()).toEqual(["Café app"]);
});

test("a search box of your own gets the count, and the focus goes there once the search is cleared", async () => {
  const onSearchChange = vi.fn();
  render(<DataTable {...table} search="zzz" onSearchChange={onSearchChange} />);
  await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
  expect(onSearchChange).toHaveBeenLastCalledWith("");
  expect(document.activeElement).toBe(screen.getByRole("status"));
});

test("keeps what is ticked on other pages, and gives all of it to the buttons", async () => {
  const onSelectionChange = vi.fn();
  render(
    <DataTable
      {...table}
      pageSize={2}
      isSelectable
      onSelectionChange={onSelectionChange}
      actions={<Button>New</Button>}
      selectionActions={(keys) => <Button>Delete {keys.length}</Button>}
    />,
  );
  await userEvent.click(screen.getByRole("checkbox", { name: "Select this page" }));
  await userEvent.click(screen.getByRole("button", { name: "Next page" }));
  await userEvent.click(screen.getByRole("checkbox", { name: "Select Café app" }));
  expect(onSelectionChange).toHaveBeenLastCalledWith(["1", "2", "3"]);
  expect(screen.getByRole("button", { name: "Delete 3" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "New" })).toBeNull();
  expect(screen.getByRole("status").textContent).toBe("3 selected, 3 rows");
});

test("fills in the rows that are ticked, and only those", async () => {
  render(<DataTable {...table} isSelectable />);
  const filled = () =>
    screen
      .getAllByRole("row")
      .filter((row) => row.hasAttribute("data-selected"))
      .map((row) => within(row).getByRole("rowheader").textContent);
  expect(filled()).toEqual([]);
  const box = screen.getByRole("checkbox", { name: "Select Café app" });
  await userEvent.click(box);
  expect(filled()).toEqual(["Café app"]);
  await userEvent.click(box);
  expect(filled()).toEqual([]);
});

test("forgets a ticked row that is gone", async () => {
  const { rerender } = render(<DataTable {...table} isSelectable />);
  await userEvent.click(screen.getByRole("checkbox", { name: "Select all" }));
  rerender(<DataTable {...table} rows={rows.slice(1)} isSelectable />);
  expect(screen.getByRole("status").textContent).toBe("2 selected, 2 rows");
});

test("shows empty only once there is nothing to wait for", () => {
  const { rerender } = render(<DataTable {...table} rows={[]} isLoading empty={<Empty title="No projects yet" />} pageSize={5} />);
  expect(screen.queryByText("No projects yet")).toBeNull();
  expect(screen.getByRole("status").textContent).toBe("Loading");
  rerender(<DataTable {...table} rows={[]} empty={<Empty title="No projects yet" />} pageSize={5} />);
  expect(screen.getByRole("heading", { name: "No projects yet" })).toBeTruthy();
});

test("hides columns, but never the one that names the row", async () => {
  render(<DataTable {...table} allowsHidingColumns />);
  await userEvent.click(screen.getByRole("button", { name: "Columns" }));
  expect(screen.queryByRole("menuitemcheckbox", { name: "Name" })).toBeNull();
  await userEvent.click(screen.getByRole("menuitemcheckbox", { name: "Seats" }));
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("columnheader", { name: "Seats" })).toBeNull();
});

test("a search set from outside starts at the first page", async () => {
  const { rerender } = render(<DataTable {...table} search="" pageSize={1} />);
  await userEvent.click(screen.getByRole("button", { name: "Page 2" }));
  expect(names()).toEqual(["Website 9"]);
  rerender(<DataTable {...table} search="website" pageSize={1} />);
  expect(names()).toEqual(["Website 10"]);
});
