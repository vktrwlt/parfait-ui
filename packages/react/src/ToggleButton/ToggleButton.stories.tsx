import { ToggleButton } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./ToggleButton.doc.stories";

const meta = {
  title: "Inputs/ToggleButton",
  component: ToggleButton,
} satisfies Meta<typeof ToggleButton>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("ToggleButton", {
  args: { children: "Pin" },
  render: ({ children, ...props }) => <ToggleButton {...props}>{children}</ToggleButton>,
});

export const Appearance = grouped(doc, "ToggleButton", "Appearance");
export const Size = grouped(doc, "ToggleButton", "Size");
export const Content = grouped(doc, "ToggleButton", "Content");
export const State = grouped(doc, "ToggleButton", "State");
