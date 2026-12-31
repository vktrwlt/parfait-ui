import { Button, Field, Form } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Form.doc.stories";

const meta = {
  title: "Inputs/Form",
  component: Form,
} satisfies Meta<typeof Form>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Form", {
  args: { "aria-label": "Sign up", submit: "Sign up" },
  parts: { submit: "Button.children", isPending: "Button.isPending" },
  off: { children: "it holds fields.", actions: "it takes buttons." },
  render: ({ submit, isPending, ...props }) => (
    <Form
      {...props}
      onSubmit={(event) => event.preventDefault()}
      actions={
        <Button type="submit" isPending={isPending}>
          {submit}
        </Button>
      }
    >
      <Field label="Name" name="name" isRequired />
      <Field label="Email" name="email" type="email" isRequired />
    </Form>
  ),
});

export const Length = grouped(doc, "Form", "Length");
export const Actions = grouped(doc, "Form", "Actions");
