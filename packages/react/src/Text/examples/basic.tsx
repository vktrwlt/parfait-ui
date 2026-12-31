/** Sizes, colors, and text inside other text. */
import { Stack, Text } from "@parfait-ui/react";

export function Summary() {
  return (
    <Stack gap="choices">
      <Text size="bodyLarge">You have used most of your storage.</Text>
      <Text>
        <Text as="strong" weight="bold">
          9.2 GB
        </Text>{" "}
        of 10 GB is full.
      </Text>
      <Text size="label" color="muted">
        Updated 5 minutes ago
      </Text>
    </Stack>
  );
}
