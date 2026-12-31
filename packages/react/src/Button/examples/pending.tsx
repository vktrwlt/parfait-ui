/** Loading. Keep the same label; the spinner and announcement are built in. */
import { Button } from "@parfait-ui/react";
import { useState } from "react";

export function SaveButton({ save }: { save: () => Promise<void> }) {
  const [saving, setSaving] = useState(false);
  return (
    <Button
      isPending={saving}
      pendingLabel="Saving"
      onPress={async () => {
        setSaving(true);
        try {
          await save();
        } finally {
          setSaving(false); // Also when it fails, or the button would stay busy.
        }
      }}
    >
      Save
    </Button>
  );
}
