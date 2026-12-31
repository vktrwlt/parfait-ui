import { Field, Fieldset } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("names the fields inside it", () => {
  render(
    <Fieldset legend="Address" description="Where we send it.">
      <Field label="City" />
    </Fieldset>,
  );
  expect(screen.getByRole("group", { name: "Address" }).contains(screen.getByRole("textbox", { name: "City" }))).toBe(true);
  expect(screen.getByText("Where we send it.")).toBeTruthy();
});
