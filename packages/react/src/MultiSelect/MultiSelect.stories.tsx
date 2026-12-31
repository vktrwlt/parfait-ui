import { MultiSelect } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./MultiSelect.doc.stories";

const meta = {
  title: "Inputs/MultiSelect",
  component: MultiSelect,
} satisfies Meta<typeof MultiSelect>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("MultiSelect", {
  args: {
    label: "Teams",
    description: "They all get a message.",
    errorMessage: "Choose at least one team.",
    value: ["design"],
    options: [
      { value: "design", label: "Design" },
      { value: "engineering", label: "Engineering" },
      { value: "sales", label: "Sales" },
    ],
  },
  needs: { placeholder: { value: [] } },
  render: (props) => <MultiSelect {...props} />,
});

export const Options = grouped(doc, "MultiSelect", "Options");
export const State = grouped(doc, "MultiSelect", "State");
