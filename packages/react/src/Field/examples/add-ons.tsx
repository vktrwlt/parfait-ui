/** Text, keys or a button inside the box. */
import { Button, Field, Stack } from "@parfait-ui/react";
import { useState } from "react";

export function SiteFields() {
  const [isShown, setShown] = useState(false);
  return (
    <Stack gap="fields">
      <Field label="Website" name="site" start="https://" placeholder="example.com" />
      <Field label="Weight" name="weight" inputMode="decimal" end="kg" />
      <Field
        label="Password"
        name="password"
        type={isShown ? "text" : "password"}
        end={
          <Button appearance="ghost" size="sm" onPress={() => setShown(!isShown)}>
            {isShown ? "Hide" : "Show"}
          </Button>
        }
      />
    </Stack>
  );
}
