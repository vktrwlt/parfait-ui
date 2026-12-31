import { Box, Button, Card, DatePicker, type Density as Space, Field, Heading, Menu, Provider, Select, Stack } from "@parfait-ui/react";
import { defaultBrand } from "@parfait-ui/tokens";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Provider.doc.stories";

const meta = {
  title: "Utilities/Provider",
  component: Provider,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Provider>;

export default meta;

function Sample({ density }: { density: Space }) {
  return (
    <Card>
      <Heading level={2}>{density}</Heading>
      <Stack gap="fields">
        <Field label="Name" name={density} description="Shown to everyone." />
        <Select
          label={`Size (${density})`}
          defaultValue="a"
          options={[
            { value: "a", label: "Small" },
            { value: "b", label: "Large" },
          ]}
        />
      </Stack>
      <Stack direction="row" gap="inline" wrap>
        <Button>Save</Button>
        <Menu
          trigger={
            <Button appearance="secondary" aria-label={`Open ${density} menu`}>
              Menu
            </Button>
          }
          items={[{ label: "Copy" }, { label: "Move" }]}
        />
      </Stack>
    </Card>
  );
}

Sample.displayName = "YourPage";

/** Every prop, with a control. */
export const Playground = playground("Provider", {
  args: { theme: "system", brand: defaultBrand, density: "normal", locale: "en-US" },
  choices: { locale: { "en-US": "en-US", "nl-NL": "nl-NL", "ja-JP": "ja-JP", "ar-EG": "ar-EG" } },
  off: { children: "it holds your whole app." },
  render: ({ density, ...props }) => (
    <Provider density={density} {...props}>
      <Box bg="page" padding={4}>
        <Stack>
          <Sample density={density} />
          <DatePicker label="Due date" defaultValue="2026-12-24" />
        </Stack>
      </Box>
    </Provider>
  ),
});

export const Theme = grouped(doc, "Provider", "Theme");
export const Brand = grouped(doc, "Provider", "Brand");
export const Density = grouped(doc, "Provider", "Density");
export const Setup = grouped(doc, "Provider", "Setup");
