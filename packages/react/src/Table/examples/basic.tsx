/** Text, a status, numbers, and a button on each row. */
import { Badge, Button, Table } from "@parfait-ui/react";

type Invoice = { id: string; status: "Paid" | "Due"; amount: number };

export function Invoices({ invoices, onOpen }: { invoices: Invoice[]; onOpen: (id: string) => void }) {
  return (
    <Table
      aria-label="Invoices"
      rows={invoices}
      getKey={(invoice) => invoice.id}
      columns={[
        { id: "id", title: "Invoice", value: (invoice) => invoice.id, isRowHeader: true },
        {
          id: "status",
          title: "Status",
          value: (invoice) => invoice.status,
          cell: ({ status }) => <Badge tone={status === "Paid" ? "success" : "warning"}>{status}</Badge>,
        },
        { id: "amount", title: "Amount", value: (invoice) => invoice.amount, formatOptions: { style: "currency", currency: "USD" }, align: "end" },
        {
          id: "actions",
          title: "Actions",
          align: "end",
          cell: ({ id }) => (
            <Button appearance="ghost" size="sm" aria-label={`Open ${id}`} onPress={() => onOpen(id)}>
              Open
            </Button>
          ),
        },
      ]}
    />
  );
}
