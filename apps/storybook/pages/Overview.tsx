import { Empty, Grid, Card, Link, SearchField, Stack, Text } from "@parfait-ui/react";
import { useState } from "react";
import { search } from "../../../packages/mcp/src/search";
import { componentPath, components, Section, Words } from "./words";

const groups = [...new Set(components.map((c) => c.group))].sort();
const firstLine = (name: string) => components.find((c) => c.name === name)!.parts[0].description.split("\n\n")[0]!;

const Cards = ({ names }: { names: string[] }) => (
  <Grid columns={{ base: 1, lg: 2 }} gap="content">
    {names.map((name) => (
      <Card key={name} gap="title" padding={4}>
        <Link href={componentPath(name)}>{name}</Link>
        <Text size="label" color="muted">
          <Words here={name}>{firstLine(name)}</Words>
        </Text>
      </Card>
    ))}
  </Grid>
);

/** Every component, by group, with the same search agents use. */
export function Overview() {
  const [need, setNeed] = useState("");
  const found = need.trim() ? search(components, need).slice(0, 6) : undefined;
  return (
    <Stack gap="section">
      <SearchField
        label="What do people need to do?"
        value={need}
        onChange={setNeed}
        placeholder="Pick several tags"
        description="Say it in your own words, or type another name for it."
      />
      <Text role="status" size="label" color="muted">
        {found ? `${found.length ? "Closest first" : "Nothing found"}` : `${components.length} components`}
      </Text>
      {found ? (
        found.length ? (
          <Cards names={found.map((c) => c.name)} />
        ) : (
          <Card>
            <Empty title="No component does that">Try other words, or look through the groups by emptying the box.</Empty>
          </Card>
        )
      ) : (
        groups.map((group) => (
          <Section key={group} title={group}>
            <Cards names={components.filter((c) => c.group === group).map((c) => c.name)} />
          </Section>
        ))
      )}
    </Stack>
  );
}
