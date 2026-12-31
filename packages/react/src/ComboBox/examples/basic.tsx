/** Type to find one of many. */
import { ComboBox } from "@parfait-ui/react";

export function CityField({ cities, isRequired }: { cities: { id: string; name: string }[]; isRequired?: boolean }) {
  return (
    <ComboBox
      label="City"
      name="city"
      isRequired={isRequired}
      placeholder="Start typing"
      description="Where the team meets."
      options={cities.map((city) => ({ value: city.id, label: city.name }))}
    />
  );
}
