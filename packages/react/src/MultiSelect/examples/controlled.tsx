/** Controlled, with the picks shown as badges. */
import { Badge, MultiSelect, Stack } from "@parfait-ui/react";
import { useState } from "react";

export function LabelsSelect({ labels }: { labels: string[] }) {
  const [picked, setPicked] = useState<string[]>(labels.slice(0, 2));
  return (
    <Stack gap="choices" maxWidth="sm">
      <MultiSelect label="Labels" value={picked} onChange={setPicked} options={labels.map((label) => ({ value: label, label }))} />
      <Stack direction="row" gap="inline" wrap>
        {picked.map((label) => (
          <Badge key={label}>{label}</Badge>
        ))}
      </Stack>
    </Stack>
  );
}
