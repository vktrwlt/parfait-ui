/** Three views of one project. */
import { Tabs, Text } from "@parfait-ui/react";

export function ProjectTabs() {
  return (
    <Tabs
      aria-label="Project"
      defaultValue="overview"
      items={[
        { value: "overview", label: "Overview", content: <Text>Moves the booking pages to the new design.</Text> },
        { value: "people", label: "People", content: <Text>Ana and Bo work on this.</Text> },
        { value: "billing", label: "Billing", content: <Text>Paid until March.</Text> },
        { value: "history", label: "History", isDisabled: true, content: <Text>Nothing yet.</Text> },
      ]}
    />
  );
}
