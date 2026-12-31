import { Box, Button, Card, Field, Heading, Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tip } from "./examples/basic";
import { Shifts } from "./examples/own-color";
import { OrdersByDay } from "./examples/sticky-header";

const meta = {
  title: "Layout/Box",
  component: Box,
} satisfies Meta<typeof Box>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Tinted: Story = { render: () => <Tip /> };

export const Bordered: Story = {
  render: () => (
    <Box border="default" radius="surface" padding={4}>
      <Text>A quiet area.</Text>
    </Box>
  ),
};

export const Raised: Story = {
  render: () => (
    <Box bg="default" border="default" radius="surface" shadow="sm" padding={4}>
      <Text>On top of the page.</Text>
    </Box>
  ),
};

export const OwnColor: Story = { render: () => <Shifts /> };

export const StickyHeader: Story = { render: () => <OrdersByDay /> };

export const ReadingWidth: Story = {
  render: () => (
    <Box maxWidth="sm">
      <Text>Lines stop here on a wide screen, so the eye finds the start of the next one without searching for it.</Text>
    </Box>
  ),
};

const reports = [
  { name: "Orders in May", changed: "2 days ago" },
  { name: "Late deliveries", changed: "Last week" },
  { name: "Refunds by country", changed: "3 weeks ago" },
];

export const Hovered: Story = {
  render: () => (
    <Box border="default" radius="surface" padding={2}>
      <Stack as="ul" gap={1}>
        {reports.map(({ name, changed }) => (
          <Stack key={name} as="li" direction="row" justify="between" align="baseline" paddingX={3} paddingY={2} radius="item" _hover={{ bg: "subtle" }}>
            <Stack gap="title">
              <Text>{name}</Text>
              <Text size="label" color="muted">
                {changed}
              </Text>
            </Stack>
            <Button appearance="ghost" size="sm" aria-label={`Open ${name}`}>
              Open
            </Button>
          </Stack>
        ))}
      </Stack>
    </Box>
  ),
};

export const FocusWithin: Story = {
  render: () => (
    <Stack>
      <Card as="section" aria-label="Pickup" _focusWithin={{ border: "accent" }}>
        <Heading level={3}>Pickup</Heading>
        <Field label="Street" />
      </Card>
      <Card as="section" aria-label="Delivery" _focusWithin={{ border: "accent" }}>
        <Heading level={3}>Delivery</Heading>
        <Field label="Street" />
      </Card>
    </Stack>
  ),
};
