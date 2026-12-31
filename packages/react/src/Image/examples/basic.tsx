/** With a `ratio`, its place is kept while it loads. */
import { Card, Heading, Image, Stack, Text } from "@parfait-ui/react";

export function PlaceCard({ photo }: { photo: string }) {
  return (
    <Card maxWidth="sm">
      <Image src={photo} alt="Boats in the harbor at sunset" ratio="wide" />
      <Stack gap="title">
        <Heading level={3}>Harbor</Heading>
        <Text color="muted">Our office by the water.</Text>
      </Stack>
    </Card>
  );
}
