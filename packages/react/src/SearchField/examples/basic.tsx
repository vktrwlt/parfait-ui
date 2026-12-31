/** Filters a list while typing. */
import { SearchField, Stack, Text } from "@parfait-ui/react";
import { useState } from "react";

export function ProjectSearch({ projects, initial = "" }: { projects: string[]; initial?: string }) {
  const [text, setText] = useState(initial);
  const found = projects.filter((name) => name.toLowerCase().includes(text.toLowerCase()));
  return (
    <Stack maxWidth="sm">
      <SearchField aria-label="Search projects" value={text} onChange={setText} placeholder="Search projects" />
      <Stack as="ul" gap="choices">
        {found.map((name) => (
          <Text as="li" key={name}>
            {name}
          </Text>
        ))}
      </Stack>
      <Text role="status" size="label" color="muted">
        {found.length} of {projects.length} projects
      </Text>
    </Stack>
  );
}
