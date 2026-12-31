/** Times go in and come out as "09:30". */
import { TimeField } from "@parfait-ui/react";

export function StartTime({ isRequired, isDisabled }: { isRequired?: boolean; isDisabled?: boolean }) {
  return (
    <TimeField
      label="Starts at"
      name="start"
      defaultValue="09:30"
      minValue="08:00"
      maxValue="18:00"
      isRequired={isRequired}
      isDisabled={isDisabled}
      description="During opening hours."
    />
  );
}
