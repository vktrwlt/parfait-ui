import { Button, DataTable } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ProjectTable, type Project } from "./examples/basic";
import { CustomerTable } from "./examples/controlled";
import { InvoiceTable } from "./examples/empty";

const meta = {
  title: "Data display/DataTable",
  component: DataTable,
  parameters: { layout: "padded" },
} satisfies Meta<typeof DataTable>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

const names = ["Harbor", "Quay", "Lighthouse", "Pier", "Marina", "Breakwater", "Dock 10", "Dock 9", "Ferry", "Canal", "Lock", "Buoy"];

const owners = ["Ana Silva", "Ben Okafor", "Chiara Lombardi"];

const projects: Project[] = names.map((name, i) => ({
  id: String(i + 1),
  name,
  owner: owners[i % 3]!,
  isLate: i % 4 === 1,
  budget: 1200 + ((i * 7919) % 9000),
}));

export const Full: Story = { render: () => <ProjectTable projects={projects} onDelete={() => {}} /> };

export const Loading: Story = { render: () => <ProjectTable projects={[]} isLoading onDelete={() => {}} /> };

export const NoRows: Story = { render: () => <InvoiceTable invoices={[]} onCreate={() => {}} /> };

const customers = ["Ana Silva", "Ben Okafor", "Chiara Lombardi", "Deepak Nair", "Elif Yilmaz", "Felix Wagner", "Greta Eriksen"].map((name, i) => ({
  id: String(1041 + i),
  name,
  city: ["Lisbon", "Lagos", "Milan"][i % 3]!,
}));

export const Controlled: Story = { render: () => <CustomerTable customers={customers} /> };

export const NoMatches: Story = {
  render: function Render() {
    const [search, setSearch] = useState("Harbour");
    return (
      <DataTable
        aria-label="Projects"
        columns={[
          { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
          { id: "owner", title: "Owner", value: (p) => p.owner },
        ]}
        rows={[
          { id: "1", name: "Harbor", owner: "Ana Silva" },
          { id: "2", name: "Quay", owner: "Ben Okafor" },
        ]}
        getKey={(p) => p.id}
        searchLabel="Search projects"
        searchHelp="Check the spelling, or search by name or owner."
        search={search}
        onSearchChange={setSearch}
      />
    );
  },
};

export const Sortable: Story = {
  render: () => (
    <DataTable
      aria-label="Projects"
      columns={[
        { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
        { id: "owner", title: "Owner", value: (p) => p.owner },
      ]}
      rows={[
        { id: "1", name: "Harbor", owner: "Ana Silva" },
        { id: "2", name: "Quay", owner: "Ben Okafor" },
      ]}
      getKey={(p) => p.id}
    />
  ),
};

export const Searchable: Story = {
  render: () => (
    <DataTable
      aria-label="Projects"
      columns={[
        { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
        { id: "owner", title: "Owner", value: (p) => p.owner },
      ]}
      rows={[
        { id: "1", name: "Harbor", owner: "Ana Silva" },
        { id: "2", name: "Quay", owner: "Ben Okafor" },
      ]}
      getKey={(p) => p.id}
      searchLabel="Search projects"
    />
  ),
};

export const Selectable: Story = {
  render: () => (
    <DataTable
      aria-label="Projects"
      columns={[
        { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
        { id: "owner", title: "Owner", value: (p) => p.owner },
      ]}
      rows={[
        { id: "1", name: "Harbor", owner: "Ana Silva" },
        { id: "2", name: "Quay", owner: "Ben Okafor" },
      ]}
      getKey={(p) => p.id}
      isSelectable
      selectionActions={() => <Button appearance="danger">Delete</Button>}
    />
  ),
};

export const Ticked: Story = {
  render: function Render() {
    const [keys, setKeys] = useState(["1", "3"]);
    return (
      <DataTable
        aria-label="Projects"
        columns={[
          { id: "name", title: "Name", value: (p) => p.name, isRowHeader: true },
          { id: "owner", title: "Owner", value: (p) => p.owner },
        ]}
        rows={[
          { id: "1", name: "Harbor", owner: "Ana Silva" },
          { id: "2", name: "Quay", owner: "Ben Okafor" },
          { id: "3", name: "Pier", owner: "Ana Silva" },
        ]}
        getKey={(p) => p.id}
        isSelectable
        selectedKeys={keys}
        onSelectionChange={setKeys}
        selectionActions={() => <Button appearance="danger">Delete</Button>}
      />
    );
  },
};
