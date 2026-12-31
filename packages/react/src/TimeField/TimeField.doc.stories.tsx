import { Box, DatePicker, Field, Stack, TimeField } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { StartTime } from "./examples/basic";

const meta = {
  title: "Inputs/TimeField",
  component: TimeField,
} satisfies Meta<typeof TimeField>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Default: Story = { render: () => <StartTime /> };

export const Disabled: Story = { render: () => <StartTime isDisabled /> };

/** Shows 12 or 24 hours, as the person's language does, unless `hourCycle` says which. */
export const Hours24: Story = {
  name: "24 Hours",
  render: () => <TimeField label="Departure" defaultValue="09:30" hourCycle={24} />,
};

export const InForm: Story = {
  render: () => (
    <Box maxWidth="sm">
      <Stack gap="fields">
        <DatePicker label="Day" defaultValue="2026-12-24" />
        <StartTime />
        <Field label="Notes" />
      </Stack>
    </Box>
  ),
};

export const Limits: Story = {
  render: () => <TimeField label="Visit" minValue="09:00" maxValue="17:00" description="We are open from 9 to 5." />,
};

export const Required: Story = {
  render: () => <TimeField label="Start" isRequired />,
};

export const Invalid: Story = {
  render: () => <TimeField label="Visit" isInvalid defaultValue="19:00" errorMessage="We close at 5. Pick an earlier time." />,
};

export const ReadOnly: Story = {
  render: () => <TimeField label="Departure" isReadOnly defaultValue="09:30" />,
};
