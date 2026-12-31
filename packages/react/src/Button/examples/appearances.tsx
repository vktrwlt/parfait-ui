/** Appearances and sizes. Use one primary button per area. */
import { Button } from "@parfait-ui/react";

export function Appearances() {
  return (
    <>
      <Button onPress={() => console.log("saved")}>Save</Button>
      <Button appearance="secondary">Preview</Button>
      <Button appearance="ghost" size="sm">
        Cancel
      </Button>
      <Button appearance="danger">Delete account</Button>
      <Button isDisabled>Unavailable</Button>
    </>
  );
}
