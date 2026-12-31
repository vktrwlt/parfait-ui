import { Button, DatePicker, Form } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DueDate } from "./examples/basic";
import { ReportDates } from "./examples/presets";
import { HolidayDates } from "./examples/range";

const meta = {
  title: "Inputs/DatePicker",
  component: DatePicker,
} satisfies Meta<typeof DatePicker>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const SingleDay: Story = { render: () => <DueDate value="2026-12-24" /> };

/** Submitted empty: the browser's message shows in our style. */
export const Required: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <DueDate isRequired />
    </Form>
  ),
};

export const Range: Story = { render: () => <HolidayDates value={{ start: "2026-12-24", end: "2027-01-03" }} /> };

export const RangePresets: Story = { render: () => <ReportDates /> };

export const RangeDisabled: Story = { render: () => <HolidayDates isDisabled value={{ start: "2026-12-24", end: "2027-01-03" }} /> };

/** The last day comes before the first. Says so once sent, like every field. */
export const RangeWrongOrder: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <HolidayDates value={{ start: "2026-12-24", end: "2026-12-20" }} />
    </Form>
  ),
};

/** Submitted empty: the browser's message shows in our style. */
export const RangeRequired: Story = {
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <HolidayDates isRequired />
    </Form>
  ),
};

export const Limits: Story = {
  render: () => <DatePicker label="Delivery" minValue="2026-12-10" maxValue="2026-12-31" description="From 10 to 31 December." />,
};

export const Invalid: Story = {
  render: () => <DatePicker label="Delivery" isInvalid defaultValue="2026-12-25" errorMessage="We are closed that day. Pick another." />,
};

export const ReadOnly: Story = {
  render: () => <DatePicker label="Signed on" isReadOnly defaultValue="2026-12-17" />,
};

export const Disabled: Story = {
  render: () => <DatePicker label="Delivery" isDisabled defaultValue="2026-12-17" />,
};
