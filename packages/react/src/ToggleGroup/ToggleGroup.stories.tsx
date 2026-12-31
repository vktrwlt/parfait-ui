import { ToggleGroup } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { icons, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./ToggleGroup.doc.stories";

const meta = {
  title: "Inputs/ToggleGroup",
  component: ToggleGroup,
} satisfies Meta<typeof ToggleGroup>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("ToggleGroup", {
  args: { "aria-label": "View", value: ["list"] },
  off: { options: "each can have an icon, which can't be typed in." },
  tries: { isRequired: "press the one that is on." },
  render: (props) => (
    <ToggleGroup
      aria-label="View"
      options={[
        { value: "list", label: "Mail", icon: icons.Mail },
        { value: "board", label: "Files", icon: icons.Folder },
        { value: "calendar", label: "Closed", icon: icons.Folder, isDisabled: true },
      ]}
      {...props}
    />
  ),
});

export const Selection = grouped(doc, "ToggleGroup", "Selection");
export const Size = grouped(doc, "ToggleGroup", "Size");
export const State = grouped(doc, "ToggleGroup", "State");
