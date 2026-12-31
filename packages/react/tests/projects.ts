import type { DataTableColumn } from "@parfait-ui/react";

// The rows that the tests of Table and DataTable show.
interface Project {
  id: string;
  name: string;
  seats: number | null;
  due: Date;
}
export const rows: Project[] = [
  { id: "1", name: "Website 10", seats: 1250, due: new Date(2026, 11, 24) },
  { id: "2", name: "Website 9", seats: null, due: new Date(2026, 0, 5) },
  { id: "3", name: "Café app", seats: 40, due: new Date(2025, 5, 1) },
];
export const columns: DataTableColumn<Project>[] = [
  { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
  { id: "seats", title: "Seats", value: (p) => p.seats, align: "end" },
  { id: "due", title: "Due", value: (p) => p.due },
];
export const table = { "aria-label": "Projects", columns, rows, getKey: (p: Project) => p.id };
