/** Questions and answers. Opening one closes the others. */
import { Disclosure, Text } from "@parfait-ui/react";

export function Questions() {
  return (
    <Disclosure.Group
      defaultValue={["plan"]}
      items={[
        {
          value: "plan",
          title: "Can I change my plan later?",
          content: <Text>Yes, at any time. You pay the difference for the rest of the month.</Text>,
        },
        { title: "How do I add people?", content: <Text>Open the project, choose Share, and type their email.</Text> },
        { title: "Where is my data kept?", content: <Text>In the region you picked when you signed up.</Text> },
      ]}
    />
  );
}
