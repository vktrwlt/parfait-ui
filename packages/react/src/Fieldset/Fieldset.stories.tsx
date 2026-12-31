import { Field, Fieldset } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Fieldset.doc.stories";

const meta = {
  title: "Inputs/Fieldset",
  component: Fieldset,
} satisfies Meta<typeof Fieldset>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Fieldset", {
  args: { legend: "Address", description: "Where we send the invoice." },
  off: { children: "it holds fields." },
  render: ({ legend, ...props }) => (
    <Fieldset legend={legend} {...props}>
      <Field label="Street" name="street" />
      <Field label="City" name="city" />
    </Fieldset>
  ),
});

export const Content = grouped(doc, "Fieldset", "Content");
