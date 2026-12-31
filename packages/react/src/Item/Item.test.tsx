import { Item, Button } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("is a link, or a button, with its own actions beside it", async () => {
  const onPress = vi.fn();
  render(
    <>
      <Item title="Report" href="/report" actions={<Button>Share</Button>} />
      <Item title="Invoice" onPress={onPress} />
    </>,
  );
  expect(screen.getByRole("link", { name: "Report" }).contains(screen.getByRole("button", { name: "Share" }))).toBe(false);
  await userEvent.click(screen.getByRole("button", { name: "Invoice" }));
  expect(onPress).toHaveBeenCalledOnce();
});
