/** Actions on right-click. Offer them from a button too. */
import { Card, ContextMenu, Text } from "@parfait-ui/react";

export function ProjectCard(props: { onRename: () => void; onDelete: () => void }) {
  return (
    <ContextMenu
      aria-label="Actions for Harbor"
      items={[
        { label: "Rename", shortcut: "F2", onAction: props.onRename },
        { label: "See history", href: "/projects/1/history" },
        "separator",
        { label: "Delete", tone: "danger", onAction: props.onDelete },
      ]}
    >
      <Card gap="title">
        <Text weight="bold">Harbor</Text>
        <Text color="muted">Right-click for actions</Text>
      </Card>
    </ContextMenu>
  );
}
