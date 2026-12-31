import { Form, Slider } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("moves by step, says its value your way, and stops at its limits", async () => {
  const onChange = vi.fn();
  render(<Slider label="Volume" defaultValue={0.9} minValue={0} maxValue={1} step={0.1} formatOptions={{ style: "percent" }} onChange={onChange} />);
  expect(screen.getByText("90%")).toBeTruthy();
  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}{ArrowRight}");
  expect(onChange).toHaveBeenLastCalledWith(1);
});

test("stays where it is when read-only, and still sends its value", async () => {
  render(
    <Form aria-label="Test">
      <Slider label="Volume" name="volume" defaultValue={40} isReadOnly />
    </Form>,
  );
  screen.getByRole("slider").focus();
  await userEvent.keyboard("{ArrowRight}");
  expect(new FormData(screen.getByRole<HTMLFormElement>("form")).get("volume")).toBe("40");
});
