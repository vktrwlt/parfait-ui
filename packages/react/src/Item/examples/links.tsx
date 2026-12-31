/** The whole item is a link. */
import { IconFolder } from "@parfait-ui/icons";
import { Badge, Item, Stack } from "@parfait-ui/react";

export function ProjectLinks() {
  return (
    <Stack maxWidth="sm" gap="choices">
      <Item appearance="outline" href="/projects/harbor" title="Harbor" media={<IconFolder />} actions={<Badge tone="success">On time</Badge>}>
        Changed 2 hours ago
      </Item>
      <Item appearance="outline" href="/projects/quay" title="Quay" media={<IconFolder />} actions={<Badge tone="warning">Late</Badge>}>
        Changed last week
      </Item>
    </Stack>
  );
}
