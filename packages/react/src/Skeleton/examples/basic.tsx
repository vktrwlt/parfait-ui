/** The shape of a card, until it is here. */
import { Card, Skeleton, Stack } from "@parfait-ui/react";

export function PersonLoading() {
  return (
    <Card role="status" aria-label="Getting the details" maxWidth="sm">
      <Stack direction="row" gap={3} align="center">
        <Skeleton shape="circle" />
        <Skeleton lines={2} />
      </Stack>
      <Skeleton shape="image" />
      <Skeleton shape="control" />
    </Card>
  );
}
