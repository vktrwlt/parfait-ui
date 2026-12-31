/** Levels follow the page's outline. `size` changes only the look. */
import { Heading, Stack } from "@parfait-ui/react";

export function Outline() {
  return (
    <Stack>
      <Heading level={1}>Settings</Heading>
      <Heading level={2}>Notifications</Heading>
      <Heading level={3} size="titleSmall">
        Email
      </Heading>
    </Stack>
  );
}
