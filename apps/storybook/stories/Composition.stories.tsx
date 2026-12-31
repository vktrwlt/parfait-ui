import { Avatar, Field, Link, RadioGroup, Select, Stack, Table, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Shown and explained in guides/Composition.mdx, so they stay out of the sidebar. */
export default { title: "Foundations/Composition", tags: ["!autodocs"], parameters: { layout: "padded" } } satisfies Meta;
type Story = StoryObj;

export const LabelWithALink: Story = {
  tags: ["!dev"],
  render: () => (
    <Field name="key" isRequired>
      <Stack direction="row" justify="between" align="baseline">
        <Field.Label>API key</Field.Label>
        <Text size="label">
          <Link href="#keys">Where do I find it?</Link>
        </Text>
      </Stack>
      <Field.Input placeholder="sk-…" />
      <Field.Description>We store it encrypted.</Field.Description>
      <Field.Error />
    </Field>
  ),
};

export const OptionsWithFaces: Story = {
  tags: ["!dev"],
  render: () => (
    <Select defaultValue="ana">
      <Select.Label>Owner</Select.Label>
      <Select.Input>
        {[
          ["ana", "Ana Silva"],
          ["ben", "Ben Okafor"],
        ].map(([id, name]) => (
          <Select.Option key={id} value={id!} textValue={name}>
            <Stack as="span" direction="row" gap="inline" align="center">
              <Avatar name={name!} size="sm" isDecorative />
              {name}
            </Stack>
          </Select.Option>
        ))}
      </Select.Input>
    </Select>
  ),
};

export const FieldBetweenOptions: Story = {
  tags: ["!dev"],
  render: () => (
    <RadioGroup defaultValue="custom">
      <RadioGroup.Label>Send it</RadioGroup.Label>
      <RadioGroup.Option value="now">Now</RadioGroup.Option>
      <RadioGroup.Option value="custom">To someone else</RadioGroup.Option>
      <Field aria-label="Email of someone else" type="email" placeholder="you@example.com" />
    </RadioGroup>
  ),
};

export const RowOfTotals: Story = {
  tags: ["!dev"],
  render: () => (
    <Table aria-label="Costs">
      <Table.Header>
        <Table.Row>
          <Table.Column>What</Table.Column>
          <Table.Column align="end">Cost</Table.Column>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell isRowHeader>Seats</Table.Cell>
          <Table.Cell align="end">$120.00</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell isRowHeader>Storage</Table.Cell>
          <Table.Cell align="end">$14.50</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell isRowHeader>Total</Table.Cell>
          <Table.Cell align="end">
            <Text as="span" weight="bold">
              $134.50
            </Text>
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};
