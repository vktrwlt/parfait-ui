/** On its own, and required in a form. If it is missed, a message shows by itself. */
import { Checkbox, Stack } from "@parfait-ui/react";

export function Preferences() {
  return (
    <Stack>
      <Checkbox name="news" description="About once a month.">
        Send me product news
      </Checkbox>
      <Checkbox name="terms" isRequired errorMessage="Accept the terms to go on.">
        I accept the terms
      </Checkbox>
    </Stack>
  );
}
