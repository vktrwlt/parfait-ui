import { Field } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { icons, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Field.doc.stories";

const meta = {
  title: "Inputs/Field",
  component: Field,
  argTypes: {
    isRequired: { control: "boolean" },
    isInvalid: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Field label="Email" {...args} placeholder="you@example.com" description="We only use this to sign you in." errorMessage="Enter a full email address." />
  ),
} satisfies Meta<typeof Field>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Field", {
  args: { label: "Email", description: "We only use this to sign you in.", errorMessage: "Enter an email address.", placeholder: "you@example.com", value: "" },
  choices: { start: icons, end: { Text: ".com" }, validate: { "No spaces": (value: string) => (value.includes(" ") ? "Leave out the spaces." : null) } },
  needs: { rows: { isMultiline: true } },
  tries: { validate: "type a space, then leave the box." },
  render: (props) => <Field {...props} />,
});

export const Input = grouped(doc, "Field", "Input");
export const State = grouped(doc, "Field", "State");
