/** Your own code sets the search, here with a button. */
import { Button, DataTable } from "@parfait-ui/react";
import { useState } from "react";

type Customer = { id: string; name: string; city: string };

export function CustomerTable({ customers }: { customers: Customer[] }) {
  const [search, setSearch] = useState("");

  return (
    <DataTable
      aria-label="Customers"
      rows={customers}
      getKey={(c) => c.id}
      columns={[
        { id: "name", title: "Name", value: (c) => c.name, isRowHeader: true },
        { id: "city", title: "City", value: (c) => c.city },
      ]}
      pageSize={5}
      searchLabel="Search customers"
      searchHelp="Search by name or city."
      search={search}
      onSearchChange={setSearch}
      actions={
        <Button appearance="secondary" onPress={() => setSearch("Lisbon")}>
          Only Lisbon
        </Button>
      }
    />
  );
}
