/** Colors for a meaning that only this product has, from tokens of its own. */
import { Box, Stack, Text } from "@parfait-ui/react";
import { core, createTokens, palette } from "@parfait-ui/react/tokens";

// Once in an app, in a file of its own.
const { defineTokens } = createTokens({ prefix: "orders" });

const planner = defineTokens("planner", {
  bg: {
    nightShift: { light: palette.blue50, dark: palette.blue900 },
    dayShift: core.bg.subtle,
  },
  fg: {
    nightShift: { light: palette.blue700, dark: palette.blue300 },
    dayShift: core.fg.default,
  },
});

export function Shifts() {
  return (
    <Stack gap="choices">
      <Box bg={planner.bg.dayShift} radius="control" padding={3}>
        <Text color={planner.fg.dayShift}>Day shift, 7:00 to 15:00</Text>
      </Box>
      <Box bg={planner.bg.nightShift} radius="control" padding={3}>
        <Text color={planner.fg.nightShift}>Night shift, 23:00 to 7:00</Text>
      </Box>
    </Stack>
  );
}
