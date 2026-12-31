/** Between groups, and between things in a row. */
import { Link, Separator, Stack, Text } from "@parfait-ui/react";

export function Footer() {
  return (
    <Stack>
      <Text>Everything your team is working on.</Text>
      <Separator />
      <Stack direction="row" gap={3}>
        <Link href="/help">Help</Link>
        <Separator orientation="vertical" />
        <Link href="/terms">Terms</Link>
      </Stack>
    </Stack>
  );
}
