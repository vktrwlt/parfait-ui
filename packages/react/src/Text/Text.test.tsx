import { Text } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("is a paragraph, or what you make it", () => {
  render(
    <>
      <Text>One</Text>
      <Text as="span">Two</Text>
    </>,
  );
  expect([screen.getByText("One").tagName, screen.getByText("Two").tagName]).toEqual(["P", "SPAN"]);
});
