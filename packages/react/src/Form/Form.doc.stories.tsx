import { Box, Button, Field, Form } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CompanyForm } from "./examples/sections";
import { SignUpForm } from "../../patterns/form";

const meta = {
  title: "Inputs/Form",
  component: Form,
} satisfies Meta<typeof Form>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Short: Story = { render: () => <SignUpForm signUp={async () => {}} /> };

export const Sections: Story = {
  render: () => (
    <Box maxWidth="md">
      <CompanyForm save={() => {}} />
    </Box>
  ),
};

export const WithCancel: Story = {
  render: () => (
    <Form
      onSubmit={(event) => event.preventDefault()}
      actions={
        <>
          <Button type="submit">Save</Button>
          <Button appearance="ghost">Cancel</Button>
        </>
      }
    >
      <Field label="Project name" name="name" defaultValue="Harbor" />
    </Form>
  ),
};
