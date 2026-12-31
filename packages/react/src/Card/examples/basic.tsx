/** A title, text and actions. Its props are the ones `Stack` has. */
import { Badge, Button, Card, Heading, Stack, Text } from "@parfait-ui/react";

export function ProjectCard() {
  return (
    <Card maxWidth="sm">
      {/* A small gap, so the text clearly belongs to the title. */}
      <Stack gap="title">
        <Stack direction="row" justify="between">
          <Heading level={3}>Harbor</Heading>
          <Badge tone="success">Active</Badge>
        </Stack>
        <Text color="muted">Moves the booking pages to the new design.</Text>
      </Stack>
      <Stack direction="row" gap="inline" justify="end">
        <Button appearance="ghost">Share</Button>
        <Button>Open</Button>
      </Stack>
    </Card>
  );
}
