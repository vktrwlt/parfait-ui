import { Table } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Invoices } from "./examples/basic";

const meta = {
  title: "Data display/Table",
  component: Table,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Table>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const WithActions: Story = {
  render: () => (
    <Invoices
      onOpen={() => {}}
      invoices={[
        { id: "INV-104", status: "Paid", amount: 1240 },
        { id: "INV-105", status: "Due", amount: 86.5 },
      ]}
    />
  ),
};

export const Plain: Story = {
  render: () => (
    <Table
      aria-label="Prices"
      rows={[
        { plan: "Free", support: "No", price: "$0" },
        { plan: "Team", support: "Yes", price: "$12" },
      ]}
      getKey={(row) => row.plan}
      columns={[
        { id: "plan", title: "Plan", value: (row) => row.plan, isRowHeader: true },
        { id: "support", title: "Support", value: (row) => row.support, align: "center" },
        { id: "price", title: "Price", value: (row) => row.price, align: "end" },
      ]}
    />
  ),
};
