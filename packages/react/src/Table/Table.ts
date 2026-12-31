// No "use client" here: a server component can only read `Table.Row` if this file runs there too.
import { TableBody, TableCell, TableColumn, TableHeader, TableRoot, TableRow } from "./TableParts.js";

export const Table = Object.assign(TableRoot, {
  Header: TableHeader,
  Column: TableColumn,
  Body: TableBody,
  Row: TableRow,
  Cell: TableCell,
});
