/** A list where each row opens something. */
import { IconFileText } from "@parfait-ui/icons";
import { Badge, Card, Item, Stack } from "@parfait-ui/react";

export function ReportItems(props: { onOpen: (name: string) => void }) {
  return (
    <Card maxWidth="sm">
      <Stack as="ul" dividers>
        <Item as="li" title="Budget" media={<IconFileText />} actions={<Badge>Draft</Badge>} onPress={() => props.onOpen("Budget")}>
          Changed 2 hours ago
        </Item>
        <Item as="li" title="Hiring plan" media={<IconFileText />} onPress={() => props.onOpen("Hiring plan")}>
          Changed yesterday
        </Item>
        <Item as="li" title="Office move" media={<IconFileText />} onPress={() => props.onOpen("Office move")}>
          Changed last week
        </Item>
      </Stack>
    </Card>
  );
}
