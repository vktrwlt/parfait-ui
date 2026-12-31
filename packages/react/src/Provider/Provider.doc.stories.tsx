import { Box, type Brand, Button, Card, type Density, Field, Grid, Heading, Menu, Provider, Select, Stack, Text } from "@parfait-ui/react";
import { brandInfo } from "@parfait-ui/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BrandSection } from "./examples/brand";
import { App, AppearanceSettings } from "./examples/settings";

const meta = {
  title: "Utilities/Provider",
  component: Provider,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Provider>;

export default meta;

type Story = StoryObj;

function Sample({ density }: { density: Density }) {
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

export const Brands: Story = {
  render: () => (
    <Grid columns={{ base: 1, sm: 3 }}>
      {Object.entries(brandInfo).map(([brand, { title }]) => (
        <BrandSection key={brand} brand={brand as Brand} title={title} />
      ))}
    </Grid>
  ),
};

/** The three densities side by side. A Provider inside another one changes only its section. */
export const Densities: Story = {
  render: () => (
    <Grid columns={{ base: 1, md: 3 }} align="start">
      {(["compact", "normal", "comfortable"] as const).map((density) => (
        <Provider key={density} density={density}>
          <Sample density={density} />
        </Provider>
      ))}
    </Grid>
  ),
};

/** A dark section keeps the density around it. */
export const DarkInsideComfortable: Story = {
  render: () => (
    <Provider density="comfortable">
      <Provider theme="dark">
        <Box padding={4}>
          <Sample density="comfortable" />
        </Box>
      </Provider>
    </Provider>
  ),
};

/** The example's switches. Here they change only this section, and are remembered after a reload. */
export const Settings: Story = {
  render: () => (
    <App>
      <Card maxWidth="sm">
        <AppearanceSettings />
      </Card>
    </App>
  ),
};

import { ArabicSection } from "./examples/locale";

export const Locale: Story = { render: () => <ArabicSection /> };

export const Themes: Story = {
  render: () => (
    <Grid columns={{ base: 1, sm: 2 }}>
      <Provider theme="light">
        <Box padding={4}>
          <Card>
            <Text>Always light</Text>
            <Button>Save</Button>
          </Card>
        </Box>
      </Provider>
      <Provider theme="dark">
        <Box padding={4}>
          <Card>
            <Text>Always dark</Text>
            <Button>Save</Button>
          </Card>
        </Box>
      </Provider>
    </Grid>
  ),
};
