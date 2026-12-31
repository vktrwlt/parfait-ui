/** A form in a dialog. Stays open while sending and after an error, closes when it works. */
import { Button, Dialog, Field } from "@parfait-ui/react";
import { useState, type FormEvent } from "react";

export function InviteDialog({ invite }: { invite: (email: string) => Promise<void> }) {
  const [isOpen, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const email = String(new FormData(event.currentTarget).get("email"));
    setSending(true);
    setError(undefined);
    try {
      await invite(email);
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Dialog
      trigger={<Button>Invite</Button>}
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (sending) return;
        setError(undefined);
        setOpen(open);
      }}
      title="Invite someone"
      onSubmit={submit}
      actions={
        <>
          <Button appearance="ghost" slot="close" isDisabled={sending}>
            Cancel
          </Button>
          {/* No slot="close" here: it would close before the answer arrives. */}
          <Button type="submit" isPending={sending}>
            Send invite
          </Button>
        </>
      }
    >
      <Field label="Email" name="email" type="email" isRequired autoFocus serverError={error} />
    </Dialog>
  );
}
