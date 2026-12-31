import { Button, Checkbox, Form } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Preferences } from "./examples/basic";
import { SelectPeople } from "./examples/select-all";

const meta = {
  title: "Inputs/Checkbox",
  component: Checkbox,
} satisfies Meta<typeof Checkbox>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Consent: Story = { render: () => <Preferences /> };

export const SelectAll: Story = { render: () => <SelectPeople /> };

/** Submit without ticking them: the first shows the browser's own message, the second ours. */
export const Required: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <Checkbox name="budget" isRequired>
        I have checked the budget
      </Checkbox>
      <Preferences />
    </Form>
  ),
};

export const Unchecked: Story = {
  render: () => <Checkbox name="news">Send me product news</Checkbox>,
};

export const Checked: Story = {
  render: () => (
    <Checkbox name="summary" defaultSelected>
      Send me a weekly summary
    </Checkbox>
  ),
};

export const Indeterminate: Story = {
  render: () => <Checkbox isIndeterminate>All projects</Checkbox>,
};

export const WithDescription: Story = {
  render: () => (
    <Checkbox name="public" description="Anyone with the link can read it.">
      Make this public
    </Checkbox>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Checkbox isInvalid errorMessage="Accept the terms to go on.">
      I accept the terms
    </Checkbox>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <Checkbox isReadOnly defaultSelected>
      I have checked the budget
    </Checkbox>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Checkbox isDisabled defaultSelected>
      Two-step sign-in, set by your company
    </Checkbox>
  ),
};
