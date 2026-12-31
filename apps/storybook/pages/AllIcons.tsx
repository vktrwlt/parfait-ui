import * as icons from "@parfait-ui/icons";
import type { IconProps, IconSize } from "@parfait-ui/icons";
import { Button, Card, Empty, Grid, SearchField, Stack, Text, ToggleGroup } from "@parfait-ui/react";
import { useState, type ComponentType } from "react";
/** The list itself, so the page follows when it is saved. */
import source from "../../../packages/icons/src/index.ts?raw";

const all = [...source.matchAll(/const (Icon\w+) = .*?icon\((\w+)\)/g)].map(([, name, drawing]) => ({
  name: name!,
  Icon: (icons as unknown as Record<string, ComponentType<IconProps>>)[name!]!,
  search: `${name} ${drawing}`.toLowerCase(),
}));

/** Every icon, to search, see at each size, and copy. */
export function AllIcons() {
  const [need, setNeed] = useState("");
  const [size, setSize] = useState<IconSize>("lg");
  const [copied, setCopied] = useState("");
  const words = need.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = all.filter((icon) => words.every((word) => icon.search.includes(word)));
  const copy = async (name: string) => {
    await navigator.clipboard.writeText(`import { ${name} } from "@parfait-ui/icons";`);
    setCopied(name);
  };
  return (
    <Stack gap="content">
      <SearchField label="Name" value={need} onChange={setNeed} placeholder="arrow" />
      <ToggleGroup
        aria-label="Size"
        value={[size]}
        onChange={([value]) => value && setSize(value as IconSize)}
        options={["sm", "md", "lg", "xl"].map((value) => ({ value, label: value }))}
      />
      <Text role="status" size="label" color="muted">
        {copied ? `Copied the import of ${copied}` : `${shown.length} ${shown.length === 1 ? "icon" : "icons"}`}
      </Text>
      {shown.length === 0 ? (
        <Card>
          <Empty title="No icon has that name">Try one word for what is in the picture, such as "bell". If it is missing, add it as described below.</Empty>
        </Card>
      ) : (
        <Grid as="ul" columns={{ base: 2, sm: 3, lg: 4 }} gap="title">
          {shown.map(({ name, Icon }) => (
            <li key={name} style={{ margin: 0 }}>
              <Button appearance="ghost" style={{ width: "100%" }} onPress={() => copy(name)}>
                <Icon size={size} />
                {name.slice(4)}
              </Button>
            </li>
          ))}
        </Grid>
      )}
    </Stack>
  );
}
