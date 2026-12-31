/** Icon only. The label is what screen readers say. */
import { IconPlus } from "@parfait-ui/icons";
import { Button } from "@parfait-ui/react";

export function AddButton() {
  return (
    <Button appearance="secondary" aria-label="Add item">
      <IconPlus />
    </Button>
  );
}
