/** Beside a name, it is decorative. On its own, screen readers say the name. */
import { Avatar, Stack, Text } from "@parfait-ui/react";

export function People({ photo }: { photo: string }) {
  return (
    <Stack>
      <Stack direction="row" gap={3}>
        <Avatar name="Ana Ruiz" src={photo} isDecorative />
        <Stack gap={0}>
          <Text weight="bold">Ana Ruiz</Text>
          <Text size="label" color="muted">
            Designer
          </Text>
        </Stack>
      </Stack>
      <Stack direction="row" gap="inline">
        <Avatar name="Bo Chen" size="sm" />
        <Avatar name="Cy" />
        <Avatar name="Dana van Dijk" size="lg" />
      </Stack>
    </Stack>
  );
}
