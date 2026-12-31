import { Switch } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailAlerts } from "./examples/basic";

const meta = {
  title: "Inputs/Switch",
  component: Switch,
} satisfies Meta<typeof Switch>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <EmailAlerts /> };

export const On: Story = {
  render: () => <Switch defaultSelected>Show weekends</Switch>,
};

export const ReadOnly: Story = {
  render: () => (
    <Switch isReadOnly defaultSelected>
      Two-step sign-in
    </Switch>
  ),
};

export const Disabled: Story = {
  render: () => <Switch isDisabled>Email alerts</Switch>,
};
