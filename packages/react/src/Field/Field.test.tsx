import { Button, Field, Form } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { testInput } from "../../tests/input.js";

testInput({ role: "textbox", sent: ["Ada"], make: (props) => <Field defaultValue="Ada" {...props} /> });

test("gives what is typed, not an event", async () => {
  const onChange = vi.fn();
  render(<Field label="Name" onChange={onChange} />);
  await userEvent.type(screen.getByRole("textbox"), "Ada");
  expect(onChange).toHaveBeenLastCalledWith("Ada");
});

test("takes several lines with isMultiline", async () => {
  render(<Field label="Notes" isMultiline rows={5} />);
  const box = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Notes" });
  await userEvent.type(box, "One{Enter}Two");
  expect([box.tagName, box.rows, box.value]).toEqual(["TEXTAREA", 5, "One\nTwo"]);
});

test("can't be typed in when read-only", async () => {
  const onChange = vi.fn();
  render(<Field label="Name" defaultValue="Ada" isReadOnly onChange={onChange} />);
  await userEvent.type(screen.getByRole("textbox"), "x");
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("Ada");
  expect(onChange).not.toHaveBeenCalled();
});

test("shows an error from the server", () => {
  render(<Field label="Email" serverError="This email is taken." />);
  expect(screen.getByText("This email is taken.")).toBeTruthy();
});

test("an error from the server doesn't stop the next try, and shows again if it is still true", async () => {
  let wasShown: boolean | undefined;
  const onSubmit = vi.fn((event: { preventDefault: () => void }) => {
    event.preventDefault();
    wasShown = !!screen.queryByText("This email is taken.");
  });
  render(
    <Form onSubmit={onSubmit} actions={<Button type="submit">Save</Button>}>
      <Field label="Email" serverError="This email is taken." />
    </Form>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(onSubmit).toHaveBeenCalledOnce();
  expect(wasShown).toBe(false);
  expect(screen.getByText("This email is taken.")).toBeTruthy();
});
