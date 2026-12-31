import { ScrollArea, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

const meta = { title: "Steps/ScrollArea", component: ScrollArea } satisfies Meta<typeof ScrollArea>;

export default meta;

/** The keyboard only stops at it while there is something to scroll. */
export const StopsOnlyWhenItScrolls: StoryObj = {
  render: () => (
    <div data-testid="room" style={{ width: 300, height: 400 }}>
      <ScrollArea aria-label="Terms" size="fill">
        <Text>{"Read this before you start. ".repeat(20)}</Text>
      </ScrollArea>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("group", { name: "Terms" })).toBeNull();
    canvas.getByTestId("room").style.height = "100px";
    await waitFor(() => expect(canvas.getByRole("group", { name: "Terms" })).toHaveAttribute("tabindex", "0"));
    canvas.getByTestId("room").style.height = "400px";
    await waitFor(() => expect(canvas.queryByRole("group", { name: "Terms" })).toBeNull());
  },
};
