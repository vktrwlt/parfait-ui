/** Hundreds of people: a few faces, and a button with the exact number that opens a list to search. */
import { Avatar, AvatarGroup, Button, Dialog, Item, SearchField, Stack, Text } from "@parfait-ui/react";
import { useState } from "react";

interface Person {
  id: string;
  name: string;
  src?: string;
  role: string;
}
/** More rows than this are slow to draw, and nobody reads them. Searching finds the rest. */
const most = 50;

export function AllMembers({ people }: { people: Person[] }) {
  const [search, setSearch] = useState("");
  const found = people.filter(({ name }) => name.toLowerCase().includes(search.trim().toLowerCase()));
  const shown = found.slice(0, most);
  return (
    <Stack direction="row" gap="inline" align="center">
      {/* Only the faces: the button has the number. */}
      <AvatarGroup aria-label="Some of the members" items={people.slice(0, 3)} size="sm" />
      <Dialog
        trigger={
          <Button appearance="ghost" size="sm">
            {people.length.toLocaleString("en")} members
          </Button>
        }
        onOpenChange={() => setSearch("")}
        title="Members"
        actions={
          <Button appearance="secondary" slot="close">
            Close
          </Button>
        }
      >
        <SearchField label="Find someone" value={search} onChange={setSearch} />
        <Text role="status" size="label" color="muted">
          {found.length === 0 ? "Nobody has that name." : `Showing ${shown.length} of ${found.length.toLocaleString("en")}`}
        </Text>
        <Stack as="ul" dividers>
          {shown.map(({ id, name, src, role }) => (
            <Item key={id} as="li" title={name} media={<Avatar name={name} src={src} isDecorative />}>
              {role}
            </Item>
          ))}
        </Stack>
      </Dialog>
    </Stack>
  );
}
