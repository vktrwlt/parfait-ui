/** A column, and a row that pushes its ends apart and wraps on small screens. */
import { Button, Heading, Stack, Text } from "@parfait-ui/react";

export function PageHeader() {
  return (
    <Stack as="header" gap="title">
      <Stack direction="row" justify="between" wrap>
        <Heading level={1}>Projects</Heading>
        <Button>New project</Button>
      </Stack>
      <Text color="muted">Everything your team is working on.</Text>
    </Stack>
  );
}
