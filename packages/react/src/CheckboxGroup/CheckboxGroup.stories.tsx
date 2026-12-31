import { CheckboxGroup } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./CheckboxGroup.doc.stories";

const meta = {
  title: "Inputs/CheckboxGroup",
  component: CheckboxGroup,
} satisfies Meta<typeof CheckboxGroup>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("CheckboxGroup", {
  args: {
    label: "Tell me by",
    description: "Choose as many as you like.",
    errorMessage: "Choose at least one.",
    value: ["email"],
    options: [
      { value: "email", label: "Email" },
      { value: "phone", label: "Phone", description: "From 9 to 5." },
      { value: "post", label: "Post", isDisabled: true },
    ],
  },
  render: (props) => <CheckboxGroup {...props} />,
});

export const Content = grouped(doc, "CheckboxGroup", "Content");
export const State = grouped(doc, "CheckboxGroup", "State");
