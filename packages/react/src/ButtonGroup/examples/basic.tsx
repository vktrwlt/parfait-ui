/** Several actions on one thing, joined. */
import { Button, ButtonGroup } from "@parfait-ui/react";

export function RangeButtons(props: { onMove: (days: number) => void }) {
  return (
    <ButtonGroup aria-label="Move the dates">
      <Button appearance="secondary" onPress={() => props.onMove(-7)}>
        Back a week
      </Button>
      <Button appearance="secondary" onPress={() => props.onMove(0)}>
        Today
      </Button>
      <Button appearance="secondary" onPress={() => props.onMove(7)}>
        Forward a week
      </Button>
    </ButtonGroup>
  );
}
