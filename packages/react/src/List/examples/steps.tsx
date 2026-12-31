/** Steps to follow, numbered, with a link in one of them. */
import { Link, List, Stack, Text } from "@parfait-ui/react";

export function InviteSteps() {
  return (
    <Stack gap="paragraphs">
      <Text>To invite someone:</Text>
      <List
        marker="number"
        items={[
          "Open the project and choose Share.",
          "Type their email address.",
          <>
            Pick a role. <Link href="#roles">What each role can do</Link>
          </>,
        ]}
      />
    </Stack>
  );
}
