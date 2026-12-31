import { Button, ButtonGroup } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("has a name", () => {
  render(
    <ButtonGroup aria-label="Save">
      <Button>Save</Button>
      <Button>Save as</Button>
    </ButtonGroup>,
  );
  expect(screen.getByRole("group", { name: "Save" }).querySelectorAll("button")).toHaveLength(2);
});
