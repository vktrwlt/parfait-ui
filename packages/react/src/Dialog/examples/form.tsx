/** Opened by a button. `slot="close"` closes it. */
import { Button, Dialog, Field } from "@parfait-ui/react";

export function RenameDialog() {
  return (
    <Dialog
      trigger={<Button appearance="secondary">Rename</Button>}
      title="Rename project"
      actions={
        <>
          <Button appearance="ghost" slot="close">
            Cancel
          </Button>
          <Button slot="close">Rename</Button>
        </>
      }
    >
      <Field label="Name" autoFocus defaultValue="Harbor" />
    </Dialog>
  );
}
