/** With a percentage, with your own words, and for a wait of unknown length. */
import { ProgressBar, Stack } from "@parfait-ui/react";

export function Uploads() {
  return (
    <Stack maxWidth="sm">
      <ProgressBar label="Uploading photo.png" value={64} />
      <ProgressBar label="Copying files" value={3} maxValue={8} valueLabel="3 of 8" />
      <ProgressBar label="Getting ready" isIndeterminate />
    </Stack>
  );
}
