import { Button } from "@parfait-ui/react";
import { screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";

/** The button of something that opens, and a press on it. */
export const trigger = <Button>Open</Button>;
export const open = () => userEvent.click(screen.getByRole("button", { name: "Open" }));
