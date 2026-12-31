/** Actions behind one button, with the destructive one apart. */
import { Button, Menu } from "@parfait-ui/react";

export function ProjectMenu(props: { onRename: () => void; onDelete: () => void }) {
  return (
    <Menu
      trigger={<Button appearance="secondary">Actions</Button>}
      items={[
        { label: "Rename", onAction: props.onRename },
        { label: "See history", href: "/projects/1/history" },
        { label: "Move", isDisabled: true },
        "separator",
        { label: "Delete", tone: "danger", onAction: props.onDelete },
      ]}
    />
  );
}
