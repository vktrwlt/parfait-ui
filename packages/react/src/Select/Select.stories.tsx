import { Select } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground, same } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Select.doc.stories";

const meta = {
  title: "Inputs/Select",
  component: Select,
} satisfies Meta<typeof Select>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Select", {
  args: {
    label: "Role",
    description: "Decides what they can change.",
    errorMessage: "Choose a role.",
    value: "editor",
    options: [
      { value: "viewer", label: "Can view" },
      { value: "editor", label: "Can edit" },
      { value: "owner", label: "Owner", isDisabled: true },
    ],
  },
  choices: { value: same("viewer", "editor", "owner") },
  needs: { placeholder: { value: "Not set" } },
  render: ({ value, ...props }) => <Select {...props} value={value ?? null} />,
});

export const Options = grouped(doc, "Select", "Options");
export const State = grouped(doc, "Select", "State");
