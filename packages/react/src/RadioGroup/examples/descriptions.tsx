/** Options that each need a short explanation. */
import { RadioGroup } from "@parfait-ui/react";

export function Visibility() {
  return (
    <RadioGroup
      label="Who can see it?"
      name="visibility"
      defaultValue="team"
      options={[
        { value: "team", label: "Team", description: "Everyone on your team can open and edit it." },
        { value: "private", label: "Private", description: "Only you can open it." },
      ]}
    />
  );
}
