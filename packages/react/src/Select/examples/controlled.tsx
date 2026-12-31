/** Required, from a list of data, with the choice in your own state. */
import { Select, Stack, Text } from "@parfait-ui/react";
import { useState } from "react";

export function CountrySelect({ countries }: { countries: { code: string; name: string }[] }) {
  const [code, setCode] = useState<string | null>(null);
  return (
    <Stack gap="choices">
      <Select
        label="Country"
        value={code}
        onChange={setCode}
        isRequired
        placeholder="Choose a country"
        options={countries.map((c) => ({ value: c.code, label: c.name }))}
      />
      <Text size="label" color="muted">
        Picked: {code ?? "nothing yet"}
      </Text>
    </Stack>
  );
}
