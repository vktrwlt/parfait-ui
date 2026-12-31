/** With no rows at all, an Empty takes its place. */
import { Button, DataTable, Empty } from "@parfait-ui/react";

export function InvoiceTable(props: { invoices: { id: string; total: number }[]; onCreate: () => void }) {
  return (
    <DataTable
      aria-label="Invoices"
      rows={props.invoices}
      getKey={(i) => i.id}
      columns={[
        { id: "id", title: "Number", value: (i) => i.id, isRowHeader: true },
        { id: "total", title: "Total", value: (i) => i.total, align: "end" },
      ]}
      empty={
        <Empty title="No invoices yet" actions={<Button onPress={props.onCreate}>New invoice</Button>}>
          They show up here once you send one.
        </Empty>
      }
    />
  );
}
