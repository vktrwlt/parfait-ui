/** Pick one view. One always stays pressed. */
import { ToggleGroup } from "@parfait-ui/react";

export function ViewPicker(props: { view: string; onChange: (view: string) => void }) {
  return (
    <ToggleGroup
      aria-label="View"
      isRequired
      value={[props.view]}
      onChange={([view]) => view && props.onChange(view)}
      options={[
        { value: "list", label: "List" },
        { value: "board", label: "Board" },
        { value: "calendar", label: "Calendar" },
      ]}
    />
  );
}
