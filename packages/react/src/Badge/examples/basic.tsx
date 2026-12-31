/** Every tone. The words carry the meaning; the color only helps. */
import { Badge, Stack } from "@parfait-ui/react";

export function Statuses() {
  return (
    <Stack direction="row" gap="inline" wrap>
      <Badge>Draft</Badge>
      <Badge tone="accent">New</Badge>
      <Badge tone="info">In review</Badge>
      <Badge tone="success">Live</Badge>
      <Badge tone="warning">Ending soon</Badge>
      <Badge tone="danger">Failed</Badge>
    </Stack>
  );
}
