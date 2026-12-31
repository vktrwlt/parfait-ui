/** Its sizes, and beside words. Hide the words from screen readers' second reading by naming the spinner the same. */
import { Spinner, Stack, Text } from "@parfait-ui/react";

export function Waiting() {
  return (
    <Stack align="center">
      <Stack direction="row" gap={6}>
        <Spinner size="sm" />
        <Spinner />
        <Spinner size="lg" />
      </Stack>
      <Stack direction="row" gap="inline">
        <Spinner size="sm" aria-label="Checking the address" />
        <Text aria-hidden color="muted">
          Checking the address…
        </Text>
      </Stack>
    </Stack>
  );
}
