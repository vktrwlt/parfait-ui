/** The same list as part of a page. */
import { Card, Command } from "@parfait-ui/react";

export function QuickActions(props: { onRun: (command: string) => void }) {
  return (
    <Card padding={0} maxWidth="sm">
      <Command
        aria-label="Quick actions"
        placeholder="What do you want to do?"
        items={[
          { label: "Upload a file", onAction: () => props.onRun("upload") },
          { label: "Invite someone", onAction: () => props.onRun("invite") },
          { label: "Export everything", onAction: () => props.onRun("export") },
        ]}
      />
    </Card>
  );
}
