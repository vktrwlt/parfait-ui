/** A command list over the page, with a button and Ctrl+K. */
import { Button, Command, Kbd } from "@parfait-ui/react";
import { useState } from "react";

export function CommandButton(props: { onRun: (command: string) => void }) {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <Button appearance="secondary" aria-haspopup="dialog" onPress={() => setOpen(true)}>
        Search <Kbd>Ctrl K</Kbd>
      </Button>
      <Command.Dialog
        aria-label="Commands"
        placeholder="Search commands"
        shortcut="k"
        isOpen={isOpen}
        onOpenChange={setOpen}
        items={[
          {
            title: "Go to",
            items: [
              { label: "Projects", onAction: () => props.onRun("projects") },
              { label: "People", onAction: () => props.onRun("people") },
            ],
          },
          {
            title: "Do",
            items: [
              {
                label: "New project",
                textValue: "New project create add",
                shortcut: "Ctrl+N",
                onAction: () => props.onRun("new"),
              },
              { label: "Invite someone", onAction: () => props.onRun("invite") },
            ],
          },
        ]}
      />
    </>
  );
}
