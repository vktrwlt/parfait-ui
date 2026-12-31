/** People in a list, each with something to press. */
import { Avatar, Button, Card, Item, Stack } from "@parfait-ui/react";

const people = [
  { name: "Ana Silva", role: "Owner" },
  { name: "Ben Okafor", role: "Can edit" },
  { name: "Chiara Lombardi-Fitzgerald", role: "Can view, until the end of the year" },
];

export function PeopleItems(props: { onRemove: (name: string) => void }) {
  return (
    <Card maxWidth="sm">
      <Stack as="ul" dividers>
        {people.map(({ name, role }) => (
          <Item
            key={name}
            as="li"
            title={name}
            media={<Avatar name={name} isDecorative />}
            actions={
              <Button size="sm" appearance="secondary" aria-label={`Remove ${name}`} onPress={() => props.onRemove(name)}>
                Remove
              </Button>
            }
          >
            {role}
          </Item>
        ))}
      </Stack>
    </Card>
  );
}
