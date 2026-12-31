import { Button } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Button.doc.stories";

const meta = {
  title: "Inputs/Button",
  component: Button,
  args: { children: "Save changes", onPress: fn() },
  argTypes: {
    appearance: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    isDisabled: { control: "boolean" },
    isPending: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Button", {
  args: { children: "Save changes" },
  off: { slot: "it only does something inside a Dialog." },
  needs: { pendingLabel: { isPending: true } },
  render: (props) => <Button {...props} />,
});

export const Appearance = grouped(doc, "Button", "Appearance");
export const Size = grouped(doc, "Button", "Size");
export const Content = grouped(doc, "Button", "Content");
export const State = grouped(doc, "Button", "State");
