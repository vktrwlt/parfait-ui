import { Button, DataTable, Empty } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { type Project } from "./examples/basic";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./DataTable.doc.stories";

const meta = {
  title: "Data display/DataTable",
  component: DataTable,
  parameters: { layout: "padded" },
} satisfies Meta<typeof DataTable>;

export default meta;

const names = ["Harbor", "Quay", "Lighthouse", "Pier", "Marina", "Breakwater", "Dock 10", "Dock 9", "Ferry", "Canal", "Lock", "Buoy"];

const owners = ["Ana Silva", "Ben Okafor", "Chiara Lombardi"];

const projects: Project[] = names.map((name, i) => ({
  id: String(i + 1),
  name,
  owner: owners[i % 3]!,
  isLate: i % 4 === 1,
  budget: 1200 + ((i * 7919) % 9000),
}));

/** Every prop, with a control. */
export const Playground = playground("DataTable", {
  args: {
    "aria-label": "Projects",
    columns: undefined,
    rows: projects,
    pageSize: 5,
    searchLabel: "Search projects",
    searchHelp: "Search by name, owner or budget.",
    isSelectable: true,
    allowsHidingColumns: true,
    selectedKeys: [],
    selectionActions: "Delete button",
  },
  choices: {
    actions: { Button: <Button>New project</Button> },
    empty: { Message: <Empty title="No projects yet">They show up here once you make one.</Empty> },
    selectionActions: { "Delete button": () => <Button appearance="danger">Delete</Button> },
    defaultSort: { "Name, A to Z": { column: "name", direction: "ascending" }, "Budget, highest first": { column: "budget", direction: "descending" } },
  },
  ranges: { pageSize: [1, 50] },
  off: { columns: "it holds functions.", getKey: "it is a function." },
  needs: { empty: { rows: [] }, searchHelp: { search: "zebra" }, selectionActions: { selectedKeys: ["1"] } },
  render: ({ rows, ...props }) => (
    <DataTable<Project>
      aria-label="Projects"
      {...props}
      rows={rows}
      getKey={(project) => project.id}
      columns={[
        { id: "name", title: "Name", value: (project) => project.name, isRowHeader: true },
        { id: "owner", title: "Owner", value: (project) => project.owner },
        { id: "budget", title: "Budget", value: (project) => project.budget, align: "end" },
      ]}
    />
  ),
});

export const Features = grouped(doc, "DataTable", "Features");
export const State = grouped(doc, "DataTable", "State");
