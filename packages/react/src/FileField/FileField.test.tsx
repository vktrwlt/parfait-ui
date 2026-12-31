import { Button, FileField, Form } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const png = new File(["x"], "logo.png", { type: "image/png" });

const picker = () => document.querySelector<HTMLInputElement>('input[type="file"]')!;

test("gives the files picked", async () => {
  const onChange = vi.fn();
  render(<FileField label="Logo" description="PNG, up to 2 MB." onChange={onChange} />);
  await userEvent.upload(picker(), png);
  expect(onChange).toHaveBeenCalledExactlyOnceWith([png]);
  expect(picker().getAttribute("aria-describedby")).toContain(screen.getByText("PNG, up to 2 MB.").id);
});

test("lists the names of the files when read-only", () => {
  render(<FileField label="Logo" isReadOnly fileNames={["logo.png", "icon.png"]} />);
  expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Logo" }).value).toBe("logo.png, icon.png");
});

test("asks for a file when it is required, until one is picked or the form starts over", async () => {
  const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  render(
    <Form
      onSubmit={onSubmit}
      actions={
        <>
          <Button type="submit">Save</Button>
          <Button type="reset">Clear</Button>
        </>
      }
    >
      <FileField label="Logo" isRequired />
    </Form>,
  );
  // Looking for `:invalid` sends the event again in jsdom, without end. Browsers only look.
  picker().form!.querySelector = () => picker();
  const save = () => userEvent.click(screen.getByRole("button", { name: "Save" }));
  await save();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(picker());
  expect(picker().getAttribute("aria-invalid")).toBe("true");
  await userEvent.upload(picker(), png);
  expect(picker().getAttribute("aria-invalid")).toBeNull();
  await save();
  expect(picker().getAttribute("aria-invalid")).toBe("true");
  await userEvent.click(screen.getByRole("button", { name: "Clear" }));
  expect(picker().getAttribute("aria-invalid")).toBeNull();
});

test("shows your own error", () => {
  render(<FileField label="Logo" isInvalid errorMessage="That is too big." />);
  expect(screen.getByText("That is too big.")).toBeTruthy();
});
