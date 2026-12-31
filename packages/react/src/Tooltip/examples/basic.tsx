/** Says what an icon does. The button still has its own `aria-label`. */
import { IconCopy } from "@parfait-ui/icons";
import { Button, Tooltip } from "@parfait-ui/react";

export function CopyButton({ onCopy, isOpen }: { onCopy: () => void; isOpen?: boolean }) {
  return (
    <Tooltip
      trigger={
        <Button appearance="secondary" aria-label="Copy link" onPress={onCopy}>
          <IconCopy />
        </Button>
      }
      defaultOpen={isOpen}
    >
      Copy link
    </Tooltip>
  );
}
