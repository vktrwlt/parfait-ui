/** A few options, all visible. */
import { RadioGroup } from "@parfait-ui/react";

export function Delivery() {
  return (
    <RadioGroup
      label="Delivery"
      name="delivery"
      defaultValue="standard"
      description="Express costs a little more."
      options={[
        { value: "standard", label: "Standard, 3 to 5 days" },
        { value: "express", label: "Express, tomorrow" },
        { value: "pickup", label: "Pick up in store", isDisabled: true },
      ]}
    />
  );
}
