/** The filters on a list. Each can be removed, and the list then shows more. */
import { TagGroup } from "@parfait-ui/react";
import { useState } from "react";

export function ActiveFilters() {
  const [filters, setFilters] = useState([
    { value: "open", label: "Status: Open" },
    { value: "design", label: "Team: Design" },
    { value: "week", label: "Due this week" },
  ]);
  return (
    <TagGroup
      label="Filters"
      items={filters}
      onRemove={(value) => setFilters(filters.filter((filter) => filter.value !== value))}
      emptyMessage="No filters, so everything is shown"
    />
  );
}
