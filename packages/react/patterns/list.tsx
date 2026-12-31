/** A list with lines between the rows and an action on each. Text beside a button lines up on its baseline. */
import { Badge, Box, Button, Card, Stack, Text } from "@parfait-ui/react";

type Person = { id: string; name: string; email: string; role: string };

export function PeopleList({ people, onRemove }: { people: Person[]; onRemove: (id: string) => void }) {
  return (
    <Card>
      <Stack as="ul" aria-label="People" dividers>
        {people.map((person) => (
          <Stack as="li" key={person.id} direction="row">
            <Box grow>
              <Text weight="bold">{person.name}</Text>
              <Text size="label" color="muted">
                {person.email}
              </Text>
            </Box>
            <Stack direction="row" align="baseline">
              <Badge>{person.role}</Badge>
              <Button appearance="danger" size="sm" aria-label={`Remove ${person.name}`} onPress={() => onRemove(person.id)}>
                Remove
              </Button>
            </Stack>
          </Stack>
        ))}
      </Stack>
    </Card>
  );
}
