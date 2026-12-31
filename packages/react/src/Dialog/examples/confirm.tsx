/** Confirmation, opened from your own state. Ignores outside clicks. */
import { Button, Dialog } from "@parfait-ui/react";

export function ConfirmDelete(props: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void; onDelete: () => void }) {
  return (
    <Dialog
      title="Delete this project?"
      role="alertdialog"
      size="sm"
      isOpen={props.isOpen}
      onOpenChange={props.onOpenChange}
      actions={
        <>
          <Button appearance="ghost" slot="close" autoFocus>
            Keep it
          </Button>
          <Button appearance="danger" slot="close" onPress={props.onDelete}>
            Delete
          </Button>
        </>
      }
    >
      You can't undo this.
    </Dialog>
  );
}
