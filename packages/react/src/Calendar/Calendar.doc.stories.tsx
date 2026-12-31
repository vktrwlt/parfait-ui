import { Calendar } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisitCalendar } from "./examples/basic";
import { StayCalendar } from "./examples/range";

const meta = {
  title: "Inputs/Calendar",
  component: Calendar,
} satisfies Meta<typeof Calendar>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const SingleDay: Story = { render: () => <VisitCalendar onChange={() => {}} /> };

export const Disabled: Story = { render: () => <Calendar aria-label="Day" isDisabled defaultValue="2026-12-17" /> };

export const Range: Story = { render: () => <StayCalendar /> };

export const RangeDisabled: Story = { render: () => <StayCalendar isDisabled /> };

export const Limits: Story = {
  render: () => <Calendar aria-label="Delivery" defaultValue="2026-12-17" minValue="2026-12-10" maxValue="2026-12-24" />,
};

export const ReadOnly: Story = {
  render: () => <Calendar aria-label="Launch day" isReadOnly defaultValue="2026-12-17" />,
};
