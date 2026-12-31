import { Box, Button, Card, Heading, Menu, Select, Stack } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

export default { title: "Foundations/Themes and density", tags: ["!autodocs"] } satisfies Meta;

/** Sections can force a mode. What opens from them follows along. */
export const ForcedSections: StoryObj = {
  render: () => (
    <Stack direction="row" wrap>
      {(["light", "dark"] as const).map((theme) => (
        <Box key={theme} data-theme={theme} padding={4}>
          <Card>
            <Heading level={2}>Always {theme}</Heading>
            <Select
              label={`Size (${theme})`}
              defaultValue="a"
              options={[
                { value: "a", label: "Small" },
                { value: "b", label: "Large" },
              ]}
            />
            <Menu trigger={<Button appearance="secondary">{`Open ${theme} menu`}</Button>} items={[{ label: "Copy" }]} />
          </Card>
        </Box>
      ))}
    </Stack>
  ),
};
