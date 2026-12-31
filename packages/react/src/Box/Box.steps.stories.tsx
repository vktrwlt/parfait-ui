import { Box, Button, Card, Stack } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

const meta = {
  title: "Steps/Box",
  component: Box,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Box>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The edge takes no room when it appears, and only the box that is reached changes. */
export const KeepsItsPlace: Story = {
  render: () => (
    <Stack>
      {["First", "Second"].map((name) => (
        <Box key={name} role="group" aria-label={name} padding={4} _focusWithin={{ border: "accent", bg: "subtle" }}>
          <Button appearance="secondary">Change {name}</Button>
        </Box>
      ))}
    </Stack>
  ),
  play: async ({ canvas, userEvent }) => {
    const [first, second] = ["First", "Second"].map((name) => canvas.getByRole("group", { name })) as [HTMLElement, HTMLElement];
    const look = (el: HTMLElement) => [getComputedStyle(el).borderTopColor, getComputedStyle(el).backgroundColor].join();
    const rest = look(first);
    const { height } = first.getBoundingClientRect();
    await userEvent.tab();
    await waitFor(() => expect(look(first)).not.toBe(rest));
    await expect(look(second)).toBe(rest);
    await expect(first.getBoundingClientRect().height).toBe(height);
    await userEvent.tab();
    await waitFor(() => expect(look(first)).toBe(rest));
    await expect(look(second)).not.toBe(rest);
  },
};

/** What makes each state true, for those that a test can set. The others follow the window, the pointer or the keyboard. */
const on: Record<string, object> = {
  _hover: { "data-hovered": "" },
  _active: { "data-pressed": "" },
  _focus: { "data-focused": "" },
  _focusWithin: { "data-focus-within": "" },
  _focusVisible: { "data-focus-visible": "" },
  _disabled: { "data-disabled": "" },
  _checked: { role: "checkbox", "aria-checked": true },
  _expanded: { role: "button", "aria-expanded": true },
  _invalid: { "data-invalid": "" },
  _required: { "data-required": "" },
  _readOnly: { "data-readonly": "" },
  _incomplete: { "data-incomplete": "" },
  _complete: { "data-complete": "" },
  _closed: { "data-closed": "" },
  _open: { "data-open": "" },
  _unavailable: { "data-unavailable": "" },
  _today: { "data-today": "" },
  _now: { "data-now": "" },
  _current: { "aria-current": true },
  _currentPage: { "aria-current": "page" },
  _currentStep: { "aria-current": "step" },
  _indeterminate: { role: "checkbox", "aria-checked": "mixed" },
  _selected: { "data-selected": "" },
  _rangeStart: { "data-range-start": "" },
  _rangeEnd: { "data-range-end": "" },
  _fullscreen: { "data-fullscreen": "" },
  _valid: { "data-valid": "" },
  _highlighted: { "data-highlighted": "" },
  _pressed: { role: "button", "aria-pressed": true },
  _grabbed: { "data-grabbed": "" },
  _dragging: { "data-dragging": "" },
  _loading: { "aria-busy": true },
  _horizontal: { "data-orientation": "horizontal" },
  _vertical: { "data-orientation": "vertical" },
  _empty: { "data-empty": "" },
  _rtl: { dir: "rtl" },
};
/** Those that a group and a peer have too. */
const shared = ["Hover", "Active", "Focus", "FocusWithin", "FocusVisible", "Disabled", "Checked", "Expanded", "Invalid"];
const attributes = (name: string) => on[`_${name[0]!.toLowerCase()}${name.slice(1)}`]!;
const accent = { bg: "accentSubtle" } as const;

/** Each state shows when it is true, and only then. */
export const EveryState: Story = {
  render: () => (
    <Stack>
      {Object.entries(on).map(([name, props]) => (
        <div key={name}>
          <Box data-testid={`${name} on`} {...{ [name]: accent }} {...props}>
            {name}
          </Box>
          <Box data-testid={`${name} off`} {...{ [name]: accent }}>
            {name}
          </Box>
        </div>
      ))}
      {shared.flatMap((name) =>
        ["on", "off"].map((is) => (
          <div key={name + is}>
            <Box className="group" {...(is === "on" && attributes(name))}>
              <Box data-testid={`_group${name} ${is}`} {...{ [`_group${name}`]: accent }}>
                Group
              </Box>
            </Box>
            <Box className="peer" {...(is === "on" && attributes(name))}>
              Peer
            </Box>
            <Box data-testid={`_peer${name} ${is}`} {...{ [`_peer${name}`]: accent }}>
              After it
            </Box>
          </div>
        )),
      )}
    </Stack>
  ),
  play: async ({ canvas }) => {
    const fills = (id: string) => getComputedStyle(canvas.getByTestId(id)).backgroundColor !== "rgba(0, 0, 0, 0)";
    const names = [...Object.keys(on), ...shared.flatMap((name) => [`_group${name}`, `_peer${name}`])];
    await expect(names.filter((name) => !fills(`${name} on`))).toEqual([]);
    await expect(names.filter((name) => fills(`${name} off`))).toEqual([]);
  },
};

/** The place among its siblings, and which state wins when several are true, in whatever order they are written. */
export const PlaceAndOrder: Story = {
  render: () => (
    <Stack>
      <Stack as="ul" gap={1}>
        {["one", "two", "three"].map((name) => (
          <Box key={name} as="li" data-testid={name} _first={{ bg: "accentSubtle" }} _last={{ bg: "dangerSubtle" }} _even={{ bg: "successSubtle" }}>
            {name}
          </Box>
        ))}
      </Stack>
      {(["accentSubtle", "dangerSubtle", "successSubtle"] as const).map((bg) => (
        <Box key={bg} data-testid={bg} bg={bg}>
          {bg}
        </Box>
      ))}
      <Card data-testid="card">Without a state</Card>
      <Card data-testid="card with a state" _hover={{ border: "accent" }}>
        With one
      </Card>
      <Box data-testid="hovered" bg="subtle" _hover={{ bg: "accentSubtle" }} _selected={{ bg: "dangerSubtle" }} data-hovered="" data-selected="">
        Hovered and selected
      </Box>
      <Box data-testid="pressed" _active={{ bg: "accentSubtle" }} _hover={{ bg: "dangerSubtle" }} data-hovered="" data-pressed="">
        Pressed and hovered
      </Box>
      <Box
        data-testid="disabled"
        _disabled={{ bg: "accentSubtle" }}
        _groupHover={{ bg: "dangerSubtle" }}
        _hover={{ bg: "dangerSubtle" }}
        data-hovered=""
        data-disabled=""
      >
        Disabled and hovered
      </Box>
    </Stack>
  ),
  play: async ({ canvas }) => {
    const fill = (id: string) => getComputedStyle(canvas.getByTestId(id)).backgroundColor;
    await expect([fill("one"), fill("two"), fill("three")]).toEqual([fill("accentSubtle"), fill("successSubtle"), fill("dangerSubtle")]);
    for (const id of ["hovered", "pressed", "disabled"]) await expect(fill(id), id).toBe(fill("accentSubtle"));
    // A card keeps its own edge until the state is true.
    const edge = (id: string) => getComputedStyle(canvas.getByTestId(id)).borderTopColor;
    await expect(edge("card with a state")).toBe(edge("card"));
  },
};
