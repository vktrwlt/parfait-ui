/** Sorting, search, pages, ticked rows and hidden columns. */
import { Badge, Button, DataTable, type DataTableColumn } from "@parfait-ui/react";

export interface Project {
  id: string;
  name: string;
  owner: string;
  isLate: boolean;
  budget: number;
}

const columns: DataTableColumn<Project>[] = [
  { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
  { id: "owner", title: "Owner", value: (p) => p.owner },
  {
    id: "status",
    title: "Status",
    value: (p) => (p.isLate ? "Late" : "On time"),
    cell: (p) => <Badge tone={p.isLate ? "warning" : "success"}>{p.isLate ? "Late" : "On time"}</Badge>,
  },
  { id: "budget", title: "Budget", value: (p) => p.budget, formatOptions: { style: "currency", currency: "EUR" }, align: "end" },
];

export function ProjectTable(props: { projects: Project[]; isLoading?: boolean; onDelete: (ids: string[]) => void }) {
  return (
    <DataTable
      aria-label="Projects"
      columns={columns}
      rows={props.projects}
      getKey={(p) => p.id}
      defaultSort={{ column: "name", direction: "ascending" }}
      searchLabel="Search projects"
      searchHelp="Search by name, owner, status or budget."
      pageSize={5}
      isSelectable
      selectionActions={(ids) => (
        <Button appearance="danger" onPress={() => props.onDelete(ids)}>
          Delete
        </Button>
      )}
      allowsHidingColumns
      isLoading={props.isLoading}
    />
  );
}
