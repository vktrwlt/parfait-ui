import { Empty, Button } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("an empty list says so in a heading of the right level", () => {
  render(
    <Empty title="No projects yet" headingLevel={2} actions={<Button>New project</Button>}>
      Make your first one.
    </Empty>,
  );
  expect(screen.getByRole("heading", { level: 2, name: "No projects yet" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "New project" })).toBeTruthy();
});
