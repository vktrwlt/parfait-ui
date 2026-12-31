/** Points in a text, with a bullet before each. */
import { Heading, List, Stack } from "@parfait-ui/react";

export function PlanIncludes() {
  return (
    <Stack gap="heading">
      <Heading level={3}>Every plan includes</Heading>
      <List items={["Projects without a limit", "10 GB of storage for each person", "Help by email, within a day"]} />
    </Stack>
  );
}
