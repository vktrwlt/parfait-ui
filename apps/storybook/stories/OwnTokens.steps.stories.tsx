import { Box, type Brand, Button, Card, Popover, Provider, Text } from "@parfait-ui/react";
import { core, createTokens, palette } from "@parfait-ui/react/tokens";
import { defaultBrand, palettes } from "@parfait-ui/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen } from "storybook/test";

const { defineTokens, TokenStyles } = createTokens({ prefix: "orders" });
const planner = defineTokens("planner", {
  bg: { shift: { light: palette.accent50, dark: palette.accent900 } },
  fg: { shift: { light: palette.accent700, dark: palette.accent300 } },
  size: { between: core.gap.content },
});

/** Another brand, when there is one. */
const other = Object.keys(palettes).at(-1) as Brand;

const meta = { title: "Steps/Own tokens" } satisfies Meta;

export default meta;

type Story = StoryObj;

/** One shift with the token as a prop, and one with its variable, as a CSS file would use it. */
const Shift = ({ name }: { name: string }) => (
  <>
    <TokenStyles of={planner} />
    <Box bg={planner.bg.shift} data-testid={`${name} prop`}>
      <Text color={planner.fg.shift}>{name}</Text>
    </Box>
    <div data-testid={`${name} variable`} style={{ background: "var(--orders-planner-bg-shift)", padding: "var(--orders-planner-size-between)" }}>
      {name}
    </div>
  </>
);

const rgb = (hex: string) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;
const look = (name: string, way: string) => getComputedStyle(screen.getByTestId(`${name} ${way}`));

/** In CSS, a variable keeps the value of the place where it is set. So sections and what opens in them are the ones that can go wrong. */
export const Everywhere: Story = {
  globals: { theme: "light", brand: defaultBrand, density: "normal" },
  render: () => (
    <>
      <Shift name="page" />
      <Provider theme="dark">
        <Shift name="dark" />
      </Provider>
      <Provider brand={other} density="compact">
        <Shift name="section" />
        <Popover trigger={<Button>Open</Button>} aria-label="Shift">
          <Shift name="popover" />
        </Popover>
      </Provider>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog");
    const [first, second] = [palettes[defaultBrand], palettes[other]];
    for (const [name, color] of [
      ["page", first.accent50],
      ["dark", first.accent900],
      ["section", second.accent50],
      ["popover", second.accent50],
    ] as const)
      for (const way of ["prop", "variable"]) await expect(look(name, way).backgroundColor, `${name}, as a ${way}`).toBe(rgb(color));
    await expect(look("section", "variable").paddingTop).not.toBe(look("page", "variable").paddingTop);
    await expect(look("popover", "variable").paddingTop).toBe(look("section", "variable").paddingTop);
  },
};

/** What an app's CSS could try. A brand is the same in every product, so none of it does anything. */
const tries = [":root", ":root, [data-theme], [data-brand], [data-density]", "html:root:root"].flatMap((where) =>
  ["", " !important"].map(
    (how) =>
      `${where} { ${["bg-primary: red", "raw-accent600: red", "raw-blue50: red", "inset-surface: 1px", "radius-surface: 1px", "card-radius: 1px", "button-bg-primary: red"].map((change) => `--parfait-${change}${how}`).join("; ")} }`,
  ),
);

export const TheThemeStays: Story = {
  render: () => (
    <>
      <Card data-testid="page card">
        <Button>Save</Button>
      </Card>
      <Provider brand={other} theme="dark" density="compact">
        <Card data-testid="section card">
          <Button>Send</Button>
        </Card>
      </Provider>
    </>
  ),
  play: async ({ canvas }) => {
    const all = () =>
      [...canvas.getAllByRole("button"), ...canvas.getAllByTestId(/card/)].map((element) => {
        const { backgroundColor, padding, borderRadius } = getComputedStyle(element);
        return { backgroundColor, padding, borderRadius };
      });
    const before = all();
    for (const css of tries) {
      const sheet = document.head.appendChild(Object.assign(document.createElement("style"), { textContent: css }));
      try {
        await expect(all(), css).toEqual(before);
      } finally {
        sheet.remove();
      }
    }
  },
};
