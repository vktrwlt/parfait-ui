/** Put one `Toaster` in the app, then call `toast` from anywhere. */
import { Button, Stack, Toaster, toast } from "@parfait-ui/react";

export function SaveAndArchive({ restore }: { restore: () => void }) {
  return (
    <>
      <Stack direction="row" gap="inline" wrap>
        <Button onPress={() => toast("Project saved")}>Save</Button>
        <Button appearance="secondary" onPress={() => toast("Project archived", { tone: "info", action: { label: "Undo", onPress: restore } })}>
          Archive
        </Button>
        <Button
          appearance="secondary"
          onPress={() => toast("We couldn't send the invite", { tone: "danger", description: "Check the address and try again." })}
        >
          Invite
        </Button>
      </Stack>
      <Toaster />
    </>
  );
}
