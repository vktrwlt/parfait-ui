import { Table } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Table.doc.stories";

const meta = {
  title: "Data display/Table",
  component: Table,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Table>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Table", {
  args: {
    "aria-label": "Invoices",
    title: "Amount",
    align: "end",
    isRowHeader: true,
    rows: [
      { id: "INV-104", amount: 1240 },
      { id: "INV-105", amount: 86.5 },
    ],
  },
  parts: { title: "Table.Column.children", align: "Table.Cell.align", isRowHeader: "Table.Cell.isRowHeader" },
  off: { columns: "it takes functions that say what to show." },
  render: ({ title = "Amount", align, isRowHeader, rows, ...props }) => (
    <Table
      aria-label="Invoices"
      {...props}
      rows={rows as { id: string; amount: number }[]}
      getKey={(row) => row.id}
      columns={[
        { id: "id", title: "Invoice", value: (row) => row.id, isRowHeader },
        { id: "amount", title, value: (row) => row.amount, align },
      ]}
    />
  ),
});

export const Alignment = grouped(doc, "Table", "Alignment");
