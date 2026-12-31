import { Table, Button, Provider } from "@parfait-ui/react";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { columns, table } from "../../tests/projects.js";

test("shows numbers and dates in the person's language", () => {
  render(
    <Provider locale="de">
      <Table {...table} />
    </Provider>,
  );
  expect(
    within(screen.getByRole("row", { name: /Website 10/ }))
      .getAllByRole("cell")
      .map((c) => c.textContent),
  ).toEqual(["1.250", "24.12.2026"]);
});

test("a column of buttons has a title only screen readers get", () => {
  render(<Table {...table} columns={[columns[0]!, { id: "actions", title: "Actions", cell: (p) => <Button>Edit {p.name}</Button> }]} />);
  expect(screen.getByRole("columnheader", { name: "Actions" })).toBeTruthy();
  expect(screen.getAllByRole("button")).toHaveLength(3);
});
