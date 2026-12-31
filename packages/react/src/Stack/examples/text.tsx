/** A page to read: `section` between sections, `heading` under a heading, `paragraphs` between paragraphs, `subsection` above a smaller heading. */
import { Alert, Heading, Link, List, Stack, Text } from "@parfait-ui/react";

export function HelpArticle() {
  return (
    <Stack as="article" gap="section" maxWidth="md">
      <Stack gap="title">
        <Heading level={1}>Invite your team</Heading>
        <Text color="muted">People you invite can see every project you share with them.</Text>
      </Stack>
      <Stack as="section" gap="subsection">
        <Stack gap="heading">
          <Heading level={2}>Send an invite</Heading>
          <Stack gap="paragraphs">
            <Text>
              You need to be an owner. If you are not, <Link href="#owners">ask an owner</Link> to do it.
            </Text>
            <List marker="number" items={["Open the project and choose Share.", "Type their email address.", "Pick a role and send it."]} />
            <Alert tone="info">An invite stops working after 7 days.</Alert>
          </Stack>
        </Stack>
        <Stack gap="heading">
          <Heading level={3}>If it doesn't arrive</Heading>
          <Stack gap="paragraphs">
            <Text>Check the address first, then ask them to look in their spam folder.</Text>
            <Text>Still nothing? Remove the invite and send a new one.</Text>
          </Stack>
        </Stack>
      </Stack>
      <Stack as="section" gap="heading">
        <Heading level={2}>Remove someone</Heading>
        <Text>Open the project, choose Share, then Remove next to their name. They lose access at once.</Text>
      </Stack>
    </Stack>
  );
}
