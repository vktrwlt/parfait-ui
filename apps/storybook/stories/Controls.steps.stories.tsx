import {
  Alert,
  Avatar,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  ComboBox,
  DataTable,
  Disclosure,
  Item,
  Menu,
  MultiSelect,
  NumberField,
  RadioGroup,
  Select,
  Stack,
  Switch,
  Tabs,
  TagGroup,
  ToggleButton,
} from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

const meta = { title: "Steps/Controls" } satisfies Meta;

export default meta;

type Story = StoryObj;

const options = [
  { value: "lisbon", label: "Lisbon" },
  { value: "taipei", label: "Taipei" },
];

/** Every down arrow turns over while what it opens is open, and back again. */
export const Arrows: Story = {
  render: () => (
    <Stack>
      <Select label="City" options={options} />
      <MultiSelect label="Cities" options={options} />
      <ComboBox label="Town" options={options} />
      <Menu trigger={<Button>More</Button>} items={[{ label: "Rename" }]} />
      <Disclosure title="Details">Text</Disclosure>
    </Stack>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const buttons = [...canvasElement.querySelectorAll<HTMLElement>("button[aria-expanded]")];
    await expect(buttons).toHaveLength(5);
    for (const button of buttons) {
      const turned = () => getComputedStyle([...button.querySelectorAll("svg")].at(-1)!).rotate;
      await expect(turned()).toBe("none");
      await userEvent.click(button);
      await waitFor(() => expect(button).toHaveAttribute("aria-expanded", "true"));
      await waitFor(() => expect(turned()).toBe("180deg"));
      if (button.closest("[data-slot=disclosure]")) continue;
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(turned()).toBe("none"));
    }
  },
};

/** A button in a disabled input fades with the input, not once more. */
export const FadesOnce: Story = {
  render: () => <NumberField label="Seats" defaultValue={3} isDisabled />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector("button")!;
    let opacity = 1;
    for (let el: Element | null = button; el; el = el.parentElement) opacity *= Number(getComputedStyle(el).opacity);
    await expect(opacity).toBe(0.5);
  },
};

/** What looks lower than 24px can be pressed above and below its words. */
export const RoomToPress: Story = {
  render: () => (
    <Stack padding={4}>
      <Breadcrumbs items={[{ label: "Projects", href: "#projects" }, { label: "Harbor" }]} />
      <DataTable
        aria-label="Projects"
        getKey={(p) => p.id}
        columns={[{ id: "name", title: "Name", value: (p) => p.name, isRowHeader: true }]}
        rows={[{ id: "1", name: "Harbor" }]}
      />
    </Stack>
  ),
  play: async () => {
    for (const el of [screen.getByRole("link", { name: "Projects" }), screen.getByRole("button", { name: /Name/ })]) {
      const { left, width, top, bottom } = el.getBoundingClientRect();
      const [middle, extra] = [left + width / 2, (24 - (bottom - top)) / 2];
      for (const y of [top - extra + 0.5, bottom + extra - 0.5]) await expect(document.elementFromPoint(middle, y)).toBe(el);
    }
  },
};

/** The words of a control are a whole number of 4px steps high, whatever their size. */
export const Lines: Story = {
  render: () => (
    <Stack align="start">
      <Badge>Late</Badge>
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const lines = [...canvasElement.querySelectorAll("[data-slot=badge], [data-slot=button]")].map((el) => getComputedStyle(el).lineHeight);
    await expect(lines).toEqual(["20px", "20px", "20px", "24px"]);
    await expect(canvasElement.querySelector("[data-slot=badge]")!.getBoundingClientRect().height).toBe(24);
  },
};

/** The middle of the capitals in the first line of text in `el`, as the browser draws them. */
function middleOfCapitals(el: Element) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node && !node.textContent!.trim()) node = walker.nextNode();
  const range = document.createRange();
  range.selectNodeContents(node!);
  const { top, height } = range.getClientRects()[0]!;
  const { fontWeight, fontSize, fontFamily } = getComputedStyle(node!.parentElement!);
  const pen = document.createElement("canvas").getContext("2d")!;
  pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
  const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down, actualBoundingBoxAscent: capital } = pen.measureText("H");
  return top + (height - up - down) / 2 + up - capital / 2;
}

/** Words alone in a control stand in its middle, by the height of their capitals, and those of a button and an input beside it are level. */
export const Centered: Story = {
  render: () => (
    <Stack align="start">
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
      <ToggleButton>Late</ToggleButton>
      <Badge>Draft</Badge>
      <Select aria-label="City" options={options} defaultValue="lisbon" />
      <Tabs aria-label="Project" items={[{ value: "people", label: "People", content: "Ana" }]} />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const controls = [
      ...canvasElement.querySelectorAll("[data-slot=button], [data-slot=toggle-button], [data-slot=badge], [data-slot=select-input], [data-slot=tabs-tab]"),
    ];
    await expect(controls.length).toBeGreaterThanOrEqual(7);
    const off = controls.map((el) => {
      const { top, height } = el.getBoundingClientRect();
      return [el.textContent, middleOfCapitals(el) - top - height / 2] as const;
    });
    await expect(off.filter(([, by]) => Math.abs(by) > 0.75)).toEqual([]);
  },
};

const Dot = () => (
  <svg aria-hidden width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor">
    <circle cx="8" cy="8" r="6" />
  </svg>
);

/** What stands beside text is level with its letters: between the middle of the capitals and that of the small ones. */
export const Middles: Story = {
  render: () => (
    <Stack>
      <TagGroup aria-label="Filters" items={[{ value: "open", label: "Open" }]} onRemove={() => {}} />
      <Checkbox defaultSelected>Email</Checkbox>
      <RadioGroup label="Plan" options={[{ value: "solo", label: "Solo" }]} />
      <Switch>Alerts</Switch>
      <Alert title="Saved" />
      <Item title="Harbor" media={<Dot />} />
      <Disclosure title="Details">Text</Disclosure>
      <Button>
        <Dot />
        Add
      </Button>
      <Select label="City" options={options} defaultValue="lisbon" />
      <DataTable
        aria-label="Projects"
        getKey={(p) => p.id}
        columns={[{ id: "name", title: "Name", value: (p) => p.name, isRowHeader: true }]}
        rows={[{ id: "1", name: "Harbor" }]}
      />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const found = (selector: string) => canvasElement.querySelector(selector)!;
    const sides: Record<string, [mark: Element, text: Element]> = {
      tag: [found("[data-slot=tag] svg"), found("[data-slot=tag]")],
      alert: [found("[data-slot=alert] svg"), found("[data-slot=alert]")],
      item: [found("[data-slot=item] svg"), found("[data-slot=item]")],
      disclosure: [found("[data-slot=disclosure] svg"), found("[data-slot=disclosure] button")],
      button: [found("[data-slot=button] svg"), found("[data-slot=button]")],
      select: [found("[data-slot=select-input] svg"), found("[data-slot=select-input]")],
      sort: [found("th svg"), found("th")],
      ...Object.fromEntries(
        ["checkbox", "radio", "switch"].map((type) => {
          const label = found(`label:has(input[${type === "switch" ? "role=switch" : `type=${type}`}])`);
          return [
            type,
            [
              [...label.querySelectorAll("*")].find(
                (el) => !el.closest("span:has(> input), input") && el.getBoundingClientRect().height >= 16 && !el.textContent,
              )!,
              label,
            ],
          ];
        }),
      ),
    };
    const off = Object.entries(sides).map(([name, [mark, text]]) => {
      const { top, height } = mark.getBoundingClientRect();
      return [name, top + height / 2 - middleOfCapitals(text)] as const;
    });
    await expect(off.filter(([, by]) => !(by >= 0.25 && by <= 1.25))).toEqual([]);
  },
};

/** What is behind an element: the fill of the closest one around it that has any. */
function behind(el: Element) {
  for (let up = el.parentElement; up; up = up.parentElement) {
    const { backgroundColor } = getComputedStyle(up);
    if (backgroundColor !== "rgba(0, 0, 0, 0)") return backgroundColor;
  }
  return "";
}

const showsUp: Story = {
  render: () => (
    <Stack align="start">
      <Button appearance="secondary">
        Filters <Badge>3</Badge>
      </Button>
      <Button appearance="ghost">
        Drafts <Badge>3</Badge>
      </Button>
      <ToggleButton defaultSelected>
        Late <Badge>3</Badge>
        <Badge tone="accent">1</Badge>
      </ToggleButton>
      <Card bg="neutral" align="start">
        <Badge>Draft</Badge>
        <Button appearance="ghost">Edit</Button>
      </Card>
      <Box bg="accentSubtle" padding={4}>
        <Stack align="start">
          <Badge>Draft</Badge>
          <Badge tone="accent">New</Badge>
          <Avatar name="Ana Diaz" />
          <Card align="start">
            <Badge>Draft</Badge>
            <Badge tone="accent">New</Badge>
            <Avatar name="Ana Diaz" />
          </Card>
        </Stack>
      </Box>
      <TagGroup aria-label="Filters" items={[{ value: "open", label: "Open" }]} onRemove={() => {}} />
    </Stack>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const hidden = () =>
      [...canvasElement.querySelectorAll("[data-slot=badge], [data-slot=avatar]")]
        .filter((el) => getComputedStyle(el).backgroundColor === behind(el))
        .map((el) => el.parentElement!.textContent);
    await expect(hidden()).toEqual([]);
    for (const button of canvasElement.querySelectorAll<HTMLElement>("[data-slot=button], [data-slot=toggle-button]")) {
      await userEvent.hover(button);
      await waitFor(() => expect(button).toHaveAttribute("data-hovered"));
      await waitFor(() => expect(hidden()).toEqual([]));
      await waitFor(() => expect(getComputedStyle(button).backgroundColor).not.toBe(behind(button)));
    }
    const remove = canvasElement.querySelector<HTMLElement>("[data-slot=tag] button")!;
    await userEvent.hover(remove);
    await waitFor(() => expect(remove).toHaveAttribute("data-hovered"));
    await waitFor(() => expect(["rgba(0, 0, 0, 0)", behind(remove)]).not.toContain(getComputedStyle(remove, "::before").backgroundColor));
  },
};

/** A badge, an avatar and the fill of a hovered button never have the color of what they stand on. */
export const ShowsUp: Story = { ...showsUp, globals: { theme: "light" } };
export const ShowsUpInDark: Story = { ...showsUp, globals: { theme: "dark" } };
