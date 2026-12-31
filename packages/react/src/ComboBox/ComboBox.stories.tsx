import { ComboBox } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground, same } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./ComboBox.doc.stories";

const meta = {
  title: "Inputs/ComboBox",
  component: ComboBox,
} satisfies Meta<typeof ComboBox>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("ComboBox", {
  args: {
    label: "City",
    description: "Where the team meets.",
    errorMessage: "Choose a city from the list.",
    value: "lisbon",
    options: [
      { value: "lisbon", label: "Lisbon" },
      { value: "london", label: "London" },
      { value: "toronto", label: "Toronto" },
    ],
  },
  choices: { value: same("lisbon", "london", "toronto") },
  off: { inputValue: "it follows what you type.", defaultInputValue: "the option in `value` sets the text." },
  tries: {
    allowsCustomValue: "type a city that isn't in the list, then leave the box.",
    menuTrigger: "press or type in the box.",
    emptyMessage: "type something that matches nothing.",
  },
  render: ({ value, ...props }) => <ComboBox {...props} value={value ?? null} />,
});

export const Options = grouped(doc, "ComboBox", "Options");
export const State = grouped(doc, "ComboBox", "State");
