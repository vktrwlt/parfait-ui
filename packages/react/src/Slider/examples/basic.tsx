/** A plain number, and a percentage in steps. */
import { Slider, Stack } from "@parfait-ui/react";

export function SoundSettings({ isDisabled }: { isDisabled?: boolean }) {
  return (
    <Stack maxWidth="sm">
      <Slider label="Volume" name="volume" defaultValue={40} isDisabled={isDisabled} />
      <Slider label="Speed" defaultValue={1} minValue={0.5} maxValue={2} step={0.25} formatOptions={{ style: "percent" }} />
    </Stack>
  );
}
