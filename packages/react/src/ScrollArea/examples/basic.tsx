/** Long text in a small space. */
import { Card, Heading, ScrollArea, Stack, Text } from "@parfait-ui/react";

export function ReleaseNotes(props: { notes: string[] }) {
  return (
    <Card maxWidth="sm">
      <Heading level={3}>What's new</Heading>
      <ScrollArea aria-label="What's new" size="sm">
        <Stack>
          {props.notes.map((note) => (
            <Text key={note}>{note}</Text>
          ))}
        </Stack>
      </ScrollArea>
    </Card>
  );
}
