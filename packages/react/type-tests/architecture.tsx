// Each line must be a type error. If one stops being an error, this file stops compiling.
import {
  Alert,
  Badge,
  Box,
  Button,
  Calendar,
  Card,
  Checkbox,
  DatePicker,
  Dialog,
  Field,
  Grid,
  Heading,
  Link,
  Menu,
  Select,
  Stack,
  Table,
  Text,
} from "@parfait-ui/react";

export const allowed = [
  <DatePicker name="due" onChange={(date) => date?.slice(0, 4)} />,
  <DatePicker isRange startName="from" endName="to" onChange={(dates) => dates?.start.slice(0, 4)} />,
  <Calendar aria-label="Day" onChange={(day) => day.slice(0, 4)} />,
  <Calendar aria-label="Days" isRange defaultValue={{ start: "2026-12-24", end: "2026-12-31" }} onChange={(days) => days.end.slice(0, 4)} />,
  <Box padding={4} paddingX={{ base: 2, md: 6 }} bg="subtle" border="default" radius="surface" />,
  <Stack gap={2} padding={4} direction={{ base: "column", sm: "row" }} />,
  <Grid gap={4} columns={3} padding={0} />,
  <Stack gap={{ base: "fields", md: "section" }} />,
  <Text size="label" color="muted" weight="bold" align="end" truncate />,
  <Card padding={4} gap={2} bg="subtle" direction="row" maxWidth="sm" />,
];

export const refused = [
  // @ts-expect-error Names by purpose are for the space between things
  <Stack padding="fields" />,
  // @ts-expect-error With isRange, a value is two dates
  <DatePicker isRange defaultValue="2026-12-24" />,
  // @ts-expect-error and without it, one
  <Calendar aria-label="Day" defaultValue={{ start: "2026-12-24", end: "2026-12-31" }} />,
  // @ts-expect-error Two dates need two names
  <DatePicker isRange name="due" />,
  // @ts-expect-error Text is about type only
  <Text margin={4} />,
  // @ts-expect-error
  <Text padding={4} />,
  // @ts-expect-error
  <Text bg="subtle" />,
  // @ts-expect-error HTML's old `color` would be accepted and do nothing
  <Heading level={2} color="muted" />,
  // @ts-expect-error
  <Heading level={2} margin={2} />,
  // @ts-expect-error Card has the layout props, not its own
  <Card size="sm" />,
  // @ts-expect-error
  <Button padding={4}>Save</Button>,
  // @ts-expect-error
  <Button color="danger">Delete</Button>,
  // @ts-expect-error
  <Badge color="danger" />,
  // @ts-expect-error
  <Alert padding={4} />,
  // @ts-expect-error
  <Link href="/" color="muted" />,
  // @ts-expect-error
  <Field gap={2} />,
  // @ts-expect-error
  <Select gap={2} />,
  // @ts-expect-error
  <Checkbox gap={2} />,
  // @ts-expect-error
  <Dialog padding={2} />,
  // @ts-expect-error
  <Dialog.Body gap={2} />,
  // @ts-expect-error
  <Menu.Item onAction={() => {}} padding={2}>
    Copy
  </Menu.Item>,
  // @ts-expect-error HTML's old table attributes
  <Table aria-label="People" cellPadding={8} />,
  // @ts-expect-error
  <Table.Cell width={80} />,
  // @ts-expect-error a step that isn't on the scale
  <Box padding={7} />,
  // @ts-expect-error a raw color
  <Box bg="#ffffff" />,
];
