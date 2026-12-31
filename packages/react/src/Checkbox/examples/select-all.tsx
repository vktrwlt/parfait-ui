/** A "select all" that shows a dash when only some are ticked. */
import { Box, Checkbox, Stack } from "@parfait-ui/react";
import { useState } from "react";

const all = ["Ana", "Bo", "Cy"];

export function SelectPeople() {
  const [picked, setPicked] = useState(["Bo"]);
  return (
    <Stack gap="choices">
      <Checkbox
        isSelected={picked.length === all.length}
        isIndeterminate={picked.length > 0 && picked.length < all.length}
        onChange={(isSelected) => setPicked(isSelected ? all : [])}
      >
        Everyone
      </Checkbox>
      <Box paddingX={6}>
        <Stack gap="choices">
          {all.map((name) => (
            <Checkbox
              key={name}
              isSelected={picked.includes(name)}
              onChange={(isSelected) => setPicked(isSelected ? [...picked, name] : picked.filter((n) => n !== name))}
            >
              {name}
            </Checkbox>
          ))}
        </Stack>
      </Box>
    </Stack>
  );
}
