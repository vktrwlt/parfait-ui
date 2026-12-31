import { Box, Stack, Table, Text, useProvider } from "@parfait-ui/react";
import { cssName, densities, tokens } from "@parfait-ui/tokens";

/** From near to far. */
const gaps = [
  ["rows", "Rows that fill in when hovered or picked"],
  ["title", "A title and the text that explains it"],
  ["label", "A label, its input and its help text"],
  ["inline", "Buttons side by side, an icon and its text, tags"],
  ["heading", "The heading of a section of text, and the text under it"],
  ["points", "The points of a list"],
  ["choices", "Options in one group"],
  ["message", "The parts of a message or a row"],
  ["paragraphs", "Paragraphs"],
  ["display", "Marketing: a display title and the text under it"],
  ["content", "Separate parts of a card, dialog or page"],
  ["subsection", "Smaller sections inside a section of text"],
  ["fields", "Fields in a form"],
  ["section", "Sections of a form or page"],
  ["actions", "Above the buttons that finish something"],
  ["chapter", "Marketing: the parts of a page. Half of this on a phone"],
] as const;
const steps = new Map(Object.entries(tokens.space).map(([name, value]) => [`var(${cssName("space", name)})`, value]));
const size = (value: string) => steps.get(value) ?? value;

/** The distances every component uses, in the density chosen in the toolbar. */
export function Distances() {
  const { density } = useProvider();
  return (
    <Table
      aria-label="Space between things"
      rows={gaps}
      getKey={([name]) => name}
      columns={[
        { id: "name", title: "Name", value: ([name]) => name, isRowHeader: true },
        { id: "between", title: "Between", value: ([, use]) => use },
        {
          id: "size",
          title: "Size",
          value: ([name]) => size(densities[density].gap[name]),
          cell: ([name]) => (
            <Stack direction="row" gap="inline">
              <Box bg="accent" style={{ width: `var(--parfait-gap-${name})`, height: 16 }} />
              <Text size="label">{size(densities[density].gap[name])}</Text>
            </Stack>
          ),
        },
      ]}
    />
  );
}
