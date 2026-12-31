/** Spacing, color and corners from props, with no CSS. */
import { Box, Text } from "@parfait-ui/react";

export function Tip() {
  return (
    <Box bg="accentSubtle" radius="md" padding={4} maxWidth="sm">
      <Text>Press Tab to move between fields.</Text>
    </Box>
  );
}
