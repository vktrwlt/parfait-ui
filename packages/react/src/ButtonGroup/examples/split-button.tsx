/** A split button: the usual action, and a menu of others. */
import { Button, ButtonGroup, Menu } from "@parfait-ui/react";

export function SaveButton(props: { onSave: () => void; onSaveCopy: () => void }) {
  return (
    <ButtonGroup aria-label="Save">
      <Button onPress={props.onSave}>Save</Button>
      <Menu
        trigger={<Button aria-label="More ways to save" />}
        items={[
          { label: "Save a copy", onAction: props.onSaveCopy },
          { label: "Download as PDF", href: "/projects/1.pdf" },
        ]}
      />
    </ButtonGroup>
  );
}
