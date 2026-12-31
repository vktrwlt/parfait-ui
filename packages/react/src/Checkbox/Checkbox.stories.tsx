import { Checkbox } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Checkbox.doc.stories";

const meta = {
  title: "Inputs/Checkbox",
  component: Checkbox,
} satisfies Meta<typeof Checkbox>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Checkbox", {
  args: { children: "Send me product news", description: "About once a month.", errorMessage: "Choose this to go on.", value: "news" },
  render: (props) => <Checkbox {...props} />,
});

export const Selection = grouped(doc, "Checkbox", "Selection");
export const Content = grouped(doc, "Checkbox", "Content");
export const State = grouped(doc, "Checkbox", "State");
