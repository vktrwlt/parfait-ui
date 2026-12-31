/** Every tone, with and without a title. */
import { Alert, Button, Stack } from "@parfait-ui/react";

export function Messages() {
  return (
    <Stack maxWidth="md">
      <Alert title="Planned update">The site will be read-only on Sunday morning.</Alert>
      <Alert tone="success">Your changes are saved.</Alert>
      <Alert
        tone="warning"
        title="Your trial ends in 3 days"
        actions={
          <Button appearance="secondary" size="sm">
            Add a card
          </Button>
        }
      >
        Add a card to keep your projects.
      </Alert>
      <Alert tone="danger" title="We couldn't save your changes">
        Check your connection and try again.
      </Alert>
    </Stack>
  );
}
