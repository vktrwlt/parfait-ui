// Every component takes a `data-testid`, and it lands on one element of the page.
import * as parfait from "@parfait-ui/react";
import { act, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, expect, test } from "vitest";
import groups from "../groups.json" with { type: "json" };

const id = { "data-testid": "mine" };
const label = { "aria-label": "Name" };
const options = [{ value: "a", label: "Apple" }];
const open = <parfait.Button>Open</parfait.Button>;
const links = [{ label: "Home", href: "/" }];

const all: Record<string, ReactElement> = {
  Alert: <parfait.Alert {...id} title="Saved" />,
  Avatar: <parfait.Avatar {...id} name="Ada" />,
  AvatarGroup: <parfait.AvatarGroup {...id} {...label} items={[{ name: "Ada" }]} />,
  Badge: <parfait.Badge {...id}>New</parfait.Badge>,
  Box: <parfait.Box {...id} />,
  Breadcrumbs: <parfait.Breadcrumbs {...id} items={links} />,
  Button: <parfait.Button {...id}>Save</parfait.Button>,
  ButtonGroup: (
    <parfait.ButtonGroup {...id} {...label}>
      {open}
    </parfait.ButtonGroup>
  ),
  Calendar: <parfait.Calendar {...id} {...label} />,
  Card: <parfait.Card {...id} />,
  Carousel: <parfait.Carousel {...id} {...label} items={["One", "Two"]} />,
  Checkbox: <parfait.Checkbox {...id}>Yes</parfait.Checkbox>,
  CheckboxGroup: <parfait.CheckboxGroup {...id} label="Fruit" options={options} />,
  CodeBlock: <parfait.CodeBlock {...id} {...label} code="a" />,
  ComboBox: <parfait.ComboBox {...id} label="Fruit" options={options} />,
  Command: <parfait.Command {...id} {...label} items={[{ label: "Save" }]} />,
  ContextMenu: (
    <parfait.ContextMenu {...id} {...label} items={[{ label: "Save" }]}>
      <div>Here</div>
    </parfait.ContextMenu>
  ),
  DataTable: <parfait.DataTable {...id} {...label} getKey={() => "1"} columns={[{ id: "a", title: "A", value: () => "x", isRowHeader: true }]} rows={[{}]} />,
  DatePicker: <parfait.DatePicker {...id} label="Day" />,
  Dialog: <parfait.Dialog {...id} trigger={open} title="Rename" isOpen />,
  Disclosure: (
    <parfait.Disclosure {...id} title="More">
      Text
    </parfait.Disclosure>
  ),
  Drawer: <parfait.Drawer {...id} trigger={open} title="Rename" isOpen />,
  Empty: <parfait.Empty {...id} title="Nothing" />,
  Field: <parfait.Field {...id} label="Name" />,
  Fieldset: <parfait.Fieldset {...id} legend="Name" />,
  FileField: <parfait.FileField {...id} label="File" />,
  Form: <parfait.Form {...id} {...label} />,
  Grid: <parfait.Grid {...id} />,
  Heading: (
    <parfait.Heading {...id} level={2}>
      A
    </parfait.Heading>
  ),
  HoverCard: (
    <parfait.HoverCard {...id} trigger={<parfait.Link href="/">Ada</parfait.Link>} isOpen>
      Text
    </parfait.HoverCard>
  ),
  Image: <parfait.Image {...id} src="/a.png" alt="A" />,
  Item: <parfait.Item {...id} title="A" />,
  Kbd: <parfait.Kbd {...id}>K</parfait.Kbd>,
  Link: (
    <parfait.Link {...id} href="/">
      A
    </parfait.Link>
  ),
  List: <parfait.List {...id} items={["A"]} />,
  Menu: <parfait.Menu {...id} trigger={open} items={[{ label: "Save" }]} isOpen />,
  Menubar: <parfait.Menubar {...id} {...label} items={[{ label: "File", items: [{ label: "Save" }] }]} />,
  Meter: <parfait.Meter {...id} label="Used" value={3} />,
  MultiSelect: <parfait.MultiSelect {...id} label="Fruit" options={options} />,
  NavigationMenu: <parfait.NavigationMenu {...id} {...label} items={links} />,
  NumberField: <parfait.NumberField {...id} label="Count" />,
  OtpField: <parfait.OtpField {...id} label="Code" />,
  Pagination: <parfait.Pagination {...id} page={1} pageCount={3} />,
  Popover: (
    <parfait.Popover {...id} {...label} trigger={open} isOpen>
      Text
    </parfait.Popover>
  ),
  ProgressBar: <parfait.ProgressBar {...id} label="Upload" value={3} />,
  RadioGroup: <parfait.RadioGroup {...id} label="Fruit" options={options} />,
  Resizable: (
    <parfait.Resizable {...id} {...label}>
      {["A", "B"]}
    </parfait.Resizable>
  ),
  ScrollArea: (
    <parfait.ScrollArea {...id} {...label}>
      A
    </parfait.ScrollArea>
  ),
  SearchField: <parfait.SearchField {...id} label="Search" />,
  Select: <parfait.Select {...id} label="Fruit" options={options} />,
  Separator: <parfait.Separator {...id} />,
  Sidebar: (
    <parfait.Sidebar {...id} {...label} items={[{ ...links[0]!, icon: "H" }]}>
      A
    </parfait.Sidebar>
  ),
  Skeleton: <parfait.Skeleton {...id} />,
  Slider: <parfait.Slider {...id} label="Volume" />,
  Spinner: <parfait.Spinner {...id} />,
  Stack: <parfait.Stack {...id} />,
  Switch: <parfait.Switch {...id}>On</parfait.Switch>,
  Table: <parfait.Table {...id} {...label} columns={[{ id: "a", title: "A", value: () => "x" }]} rows={[{}]} />,
  Tabs: <parfait.Tabs {...id} {...label} items={[{ value: "a", label: "A", content: "x" }]} />,
  TagGroup: <parfait.TagGroup {...id} label="Fruit" items={options} />,
  Text: <parfait.Text {...id}>A</parfait.Text>,
  TimeField: <parfait.TimeField {...id} label="Time" />,
  Toaster: <parfait.Toaster {...id} />,
  ToggleButton: <parfait.ToggleButton {...id}>A</parfait.ToggleButton>,
  ToggleGroup: <parfait.ToggleGroup {...id} {...label} options={options} />,
  Tooltip: (
    <parfait.Tooltip {...id} trigger={open} isOpen>
      Text
    </parfait.Tooltip>
  ),
};

let close: (() => void) | undefined;
afterEach(() => {
  act(() => close?.());
  close = undefined;
});

test("every component is here, but for Provider, which draws nothing", () => {
  expect([...Object.keys(all), "Provider"].sort()).toEqual(Object.values(groups).flat().sort());
});

test.each(Object.keys(all))("%s", (name) => {
  render(all[name]!);
  // It is on the page only while there is a message.
  if (name === "Toaster")
    act(() => {
      close = parfait.toast("Saved");
    });
  expect(screen.getAllByTestId("mine")).toHaveLength(1);
});

test("the window or list that opens has it, not the button", () => {
  render(<>{all.Dialog}</>);
  expect(screen.getByRole("dialog").getAttribute("data-testid")).toBe("mine");
});

/** Parts placed by hand. */
const parts: Record<string, ReactElement> = {
  "Breadcrumbs.Item": (
    <parfait.Breadcrumbs>
      <parfait.Breadcrumbs.Item {...id}>A</parfait.Breadcrumbs.Item>
    </parfait.Breadcrumbs>
  ),
  "Carousel.Item": (
    <parfait.Carousel {...label}>
      <parfait.Carousel.Item {...id}>A</parfait.Carousel.Item>
    </parfait.Carousel>
  ),
  "ComboBox.Input": (
    <parfait.ComboBox {...label}>
      <parfait.ComboBox.Input {...id}>{[]}</parfait.ComboBox.Input>
    </parfait.ComboBox>
  ),
  "DatePicker.Input": (
    <parfait.DatePicker {...label}>
      <parfait.DatePicker.Input {...id} />
    </parfait.DatePicker>
  ),
  "Disclosure.Title": (
    <parfait.Disclosure>
      <parfait.Disclosure.Title {...id}>A</parfait.Disclosure.Title>
    </parfait.Disclosure>
  ),
  "FileField.Input": (
    <parfait.FileField {...label}>
      <parfait.FileField.Input {...id} />
    </parfait.FileField>
  ),
  "FileField.Input, read-only": (
    <parfait.FileField {...label} isReadOnly>
      <parfait.FileField.Input {...id} />
    </parfait.FileField>
  ),
  "Menu.Group": (
    <parfait.Menu trigger={open} isOpen>
      <parfait.Menu.Group {...id} title="A">
        <parfait.Menu.Item>B</parfait.Menu.Item>
      </parfait.Menu.Group>
    </parfait.Menu>
  ),
  "Menu.Submenu": (
    <parfait.Menu trigger={open} isOpen>
      <parfait.Menu.Submenu {...id} label="A">
        <parfait.Menu.Item>B</parfait.Menu.Item>
      </parfait.Menu.Submenu>
    </parfait.Menu>
  ),
  "Menu.Separator": (
    <parfait.Menu trigger={open} isOpen>
      <parfait.Menu.Item>A</parfait.Menu.Item>
      <parfait.Menu.Separator {...id} />
      <parfait.Menu.Item>B</parfait.Menu.Item>
    </parfait.Menu>
  ),
  "Menubar.Menu": (
    <parfait.Menubar {...label}>
      <parfait.Menubar.Menu {...id} label="A">
        <parfait.Menu.Item>B</parfait.Menu.Item>
      </parfait.Menubar.Menu>
    </parfait.Menubar>
  ),
  "MultiSelect.Input": (
    <parfait.MultiSelect {...label}>
      <parfait.MultiSelect.Input {...id}>{[]}</parfait.MultiSelect.Input>
    </parfait.MultiSelect>
  ),
  "NavigationMenu.Link": (
    <parfait.NavigationMenu {...label}>
      <parfait.NavigationMenu.Link {...id} href="/">
        A
      </parfait.NavigationMenu.Link>
    </parfait.NavigationMenu>
  ),
  "NavigationMenu.Menu": (
    <parfait.NavigationMenu {...label}>
      <parfait.NavigationMenu.Menu {...id} label="A">
        B
      </parfait.NavigationMenu.Menu>
    </parfait.NavigationMenu>
  ),
  "NumberField.Input": (
    <parfait.NumberField {...label}>
      <parfait.NumberField.Input {...id} />
    </parfait.NumberField>
  ),
  "OtpField.Input": (
    <parfait.OtpField {...label}>
      <parfait.OtpField.Input {...id} />
    </parfait.OtpField>
  ),
  "SearchField.Input": (
    <parfait.SearchField {...label}>
      <parfait.SearchField.Input {...id} />
    </parfait.SearchField>
  ),
  "Select.Input": (
    <parfait.Select {...label}>
      <parfait.Select.Input {...id}>{[]}</parfait.Select.Input>
    </parfait.Select>
  ),
  "Select.Input, read-only": (
    <parfait.Select {...label} isReadOnly>
      <parfait.Select.Input {...id}>{[]}</parfait.Select.Input>
    </parfait.Select>
  ),
  "Sidebar.Layout": <parfait.Sidebar.Layout {...id}>A</parfait.Sidebar.Layout>,
  "Sidebar.Group": (
    <parfait.Sidebar.Layout>
      <parfait.Sidebar.Group {...id} title="A">
        B
      </parfait.Sidebar.Group>
    </parfait.Sidebar.Layout>
  ),
  "Sidebar.Item": (
    <parfait.Sidebar.Layout>
      <parfait.Sidebar.Item {...id} href="/" icon="A">
        B
      </parfait.Sidebar.Item>
    </parfait.Sidebar.Layout>
  ),
  "Sidebar.Toggle": (
    <parfait.Sidebar.Layout>
      <parfait.Sidebar.Toggle {...id} />
    </parfait.Sidebar.Layout>
  ),
  "Tabs.List": (
    <parfait.Tabs>
      <parfait.Tabs.List {...id} {...label}>
        <parfait.Tabs.Tab value="a">A</parfait.Tabs.Tab>
      </parfait.Tabs.List>
    </parfait.Tabs>
  ),
  "TimeField.Input": (
    <parfait.TimeField {...label}>
      <parfait.TimeField.Input {...id} />
    </parfait.TimeField>
  ),
};
test.each(Object.keys(parts))("%s", (name) => {
  render(parts[name]!);
  expect(screen.getAllByTestId("mine")).toHaveLength(1);
});
