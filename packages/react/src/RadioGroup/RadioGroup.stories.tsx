import { RadioGroup } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground, same } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./RadioGroup.doc.stories";

const meta = {
  title: "Inputs/RadioGroup",
  component: RadioGroup,
} satisfies Meta<typeof RadioGroup>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("RadioGroup", {
  args: {
    label: "Plan",
    description: "You can switch at any time.",
    errorMessage: "Choose a plan.",
    value: "team",
    options: [
      { value: "solo", label: "Solo", description: "For one person." },
      { value: "team", label: "Team", description: "Up to 20 people." },
    ],
  },
  choices: { value: same("solo", "team") },
  starts: ["name"],
  render: ({ value, ...props }) => <RadioGroup {...props} value={value ?? null} />,
});

export const Options = grouped(doc, "RadioGroup", "Options");
export const State = grouped(doc, "RadioGroup", "State");
