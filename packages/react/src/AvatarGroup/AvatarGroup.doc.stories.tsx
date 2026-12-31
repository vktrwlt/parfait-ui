import { AvatarGroup, Stack, Table } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Members } from "./examples/basic";
import { AllMembers } from "./examples/many";
import { pictures } from "../../../../apps/storybook/utils/playground";

const meta = {
  title: "Data display/AvatarGroup",
  component: AvatarGroup,
} satisfies Meta<typeof AvatarGroup>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

const people = [
  { name: "Ana Ruiz", src: pictures.Sunset },
  { name: "Bo Chen" },
  { name: "Mia Wong", src: pictures.Night },
  { name: "Dana van Dijk" },
  { name: "Eli Novak" },
  { name: "Femi Ade" },
  { name: "Gus Lind" },
];

const initials = ["Mia Wong", "Bo Chen", "Will Moss", "Dana van Dijk", "Eli Novak"].map((name) => ({ name }));

export const WithMax: Story = { render: () => <Members people={people} /> };

const roles = ["Owner", "Can edit", "Can view"];
const crowd = Array.from({ length: 1284 }, (_, i) => ({
  id: String(i),
  role: roles[Math.min(i, 2)]!,
  src: people[i]?.src,
  name: people[i]?.name ?? `${people[i % 7]!.name.split(" ")[0]} ${people[Math.floor(i / 7) % 7]!.name.split(" ").at(-1)}`,
}));

export const ManyPeople: Story = { render: () => <AllMembers people={crowd} /> };

export const Everyone: Story = { render: () => <AvatarGroup aria-label="Reviewers" items={people.slice(0, 3)} /> };

export const InTable: Story = {
  render: () => (
    <Table
      aria-label="Projects"
      columns={[
        { id: "name", title: "Project", value: (project) => project.name, isRowHeader: true },
        {
          id: "people",
          title: "People",
          value: (project) => project.total ?? project.people.length,
          cell: (project) => <AvatarGroup aria-label={`People on ${project.name}`} items={project.people} total={project.total} max={3} size="sm" />,
        },
      ]}
      getKey={(project) => project.name}
      rows={[
        { name: "Harbor", people, total: undefined },
        { name: "Atlas", people: people.slice(1, 3), total: undefined },
        { name: "All staff", people: people.slice(0, 3), total: 131 },
      ]}
    />
  ),
};

export const Sizes: Story = {
  render: () => (
    <Stack gap="content">
      <AvatarGroup aria-label="Small" items={initials} max={3} size="sm" />
      <AvatarGroup aria-label="Medium" items={initials} max={3} size="md" />
      <AvatarGroup aria-label="Large" items={initials} max={3} size="lg" />
    </Stack>
  ),
};
