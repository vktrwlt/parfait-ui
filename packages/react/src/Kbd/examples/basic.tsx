/** Keys in a sentence, one Kbd each. */
import { Kbd, Text } from "@parfait-ui/react";

export function SearchHint() {
  return (
    <Text>
      Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search.
    </Text>
  );
}
