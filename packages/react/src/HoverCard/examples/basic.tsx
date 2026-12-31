/** Who someone is, on pointing at their name. */
import { Avatar, HoverCard, Link, Stack, Text } from "@parfait-ui/react";

export function Author() {
  return (
    <Text>
      Written by{" "}
      <HoverCard trigger={<Link href="/people/ana">Ana Silva</Link>}>
        <Stack direction="row" gap={3}>
          <Avatar name="Ana Silva" isDecorative />
          <Stack gap="title">
            <Text weight="bold">Ana Silva</Text>
            <Text size="label" color="muted">
              Leads the Harbor project from Lisbon. Joined in March 2024.
            </Text>
          </Stack>
        </Stack>
      </HoverCard>
    </Text>
  );
}
