import { Resizable } from "@parfait-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

const line = () => screen.getByRole("separator", { name: "Width of the list" });

test("moves by keyboard, within its limits", async () => {
  const onResizeEnd = vi.fn();
  render(
    <Resizable aria-label="Width of the list" defaultSize={30} maxSize={45} onResizeEnd={onResizeEnd}>
      <p>List</p>
      <p>Detail</p>
    </Resizable>,
  );
  line().focus();
  await userEvent.keyboard("{ArrowRight}{Shift>}{ArrowRight}{/Shift}");
  expect(line().getAttribute("aria-valuenow")).toBe("42");
  await userEvent.keyboard("{ArrowRight}{ArrowRight}{Home}");
  expect(onResizeEnd.mock.calls.flat()).toEqual([32, 42, 44, 45, 20]);
});

test("drags, and tells the size once let go", () => {
  const onResizeEnd = vi.fn();
  render(
    <Resizable aria-label="Width of the list" onResizeEnd={onResizeEnd}>
      <p>List</p>
      <p>Detail</p>
    </Resizable>,
  );
  line().parentElement!.getBoundingClientRect = () => new DOMRect(100, 0, 1000, 400);
  line().setPointerCapture = () => {};
  fireEvent.pointerMove(line(), { clientX: 400 });
  expect(line().getAttribute("aria-valuenow")).toBe("50");
  fireEvent.pointerDown(line(), { pointerId: 1, clientX: 600 });
  fireEvent.pointerMove(line(), { clientX: 400 });
  expect(line().getAttribute("aria-valuenow")).toBe("30");
  fireEvent.pointerMove(line(), { clientX: 1090 });
  expect(onResizeEnd).not.toHaveBeenCalled();
  fireEvent.pointerUp(line());
  expect(onResizeEnd).toHaveBeenCalledExactlyOnceWith(80);
});

test("the arrow keys follow the reading direction", async () => {
  render(
    <div style={{ direction: "rtl" }}>
      <Resizable aria-label="Width of the list">
        <p>List</p>
        <p>Detail</p>
      </Resizable>
    </div>,
  );
  line().focus();
  await userEvent.keyboard("{ArrowLeft}");
  expect(line().getAttribute("aria-valuenow")).toBe("52");
});
