import { type Brand, Button, Card, Dialog, Heading, Provider } from "@parfait-ui/react";
import { brands, brandStyles, brandValues } from "@parfait-ui/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen } from "storybook/test";

const all = Object.keys(brands) as Brand[];
const other = all.at(-1)!;

const meta = { title: "Steps/Provider" } satisfies Meta;

export default meta;

type Story = StoryObj;

/** The Provider around the story sets the whole page, and what opens over it. */
export const Page: Story = {
  globals: { theme: "dark", brand: other, density: "compact" },
  render: () => (
    <Dialog trigger={<Button>Rename</Button>} title="Rename project">
      Text
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    const page = getComputedStyle(document.documentElement);
    await expect(page.colorScheme).toBe("dark");
    // Nothing else says it, so a page from a server is right too.
    await expect({ ...document.documentElement.dataset }).not.toMatchObject({ theme: expect.anything() });
    const colorOf = (color: string) => Object.assign(document.createElement("i"), { style: `color: ${color}; color-scheme: dark` });
    const wanted = document.body.appendChild(colorOf(brands[other].bg.primary));
    await userEvent.click(canvas.getByRole("button", { name: "Rename" }));
    const dialog = await screen.findByRole("dialog");
    const inside = dialog.appendChild(colorOf("var(--parfait-bg-primary)"));
    await expect(getComputedStyle(inside).color).toBe(getComputedStyle(wanted).color);
    wanted.remove();
    inside.remove();
  },
};

/** Fonts, corners and components of a brand reach every section in it, also a dark one, a compact one and what opens there. */
export const BrandsKeepTheirShape: Story = {
  render: () => (
    <>
      {all.map((brand) => (
        <Provider key={brand} brand={brand}>
          <div data-testid={`${brand} own`} />
          <Provider theme="dark">
            <div data-testid={`${brand} dark`} />
          </Provider>
          <Provider density="compact">
            <div data-testid={`${brand} compact`} />
          </Provider>
          <Card>
            <Heading level={2}>{brand}</Heading>
            <Dialog trigger={<Button>{`Open ${brand}`}</Button>} title={brand} actions={<Button>Save</Button>}>
              <div data-testid={`${brand} dialog`} />
            </Dialog>
          </Card>
        </Provider>
      ))}
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    /** What a variable is in some place, once the browser has followed it to the end. */
    const at = (place: Element, value: string, property: string) => {
      const probe = place.appendChild(document.createElement("i"));
      probe.style.setProperty(property, value);
      const is = getComputedStyle(probe).getPropertyValue(property);
      probe.remove();
      return is;
    };
    const kinds: [RegExp, string][] = [
      [/-radius(-|$)/, "border-top-left-radius"],
      [/-font-(?!weight|size)/, "font-family"],
      [/-font-weight/, "font-weight"],
      [/-shadow/, "box-shadow"],
      [/-padding/, "padding-top"],
      [/-bg/, "background-color"],
      [/-fg/, "color"],
      [/-border/, "border-top-color"],
    ];
    for (const brand of all) {
      await userEvent.click(canvas.getByRole("button", { name: `Open ${brand}` }));
      await screen.findByRole("dialog");
      for (const name of Object.keys(brandStyles))
        for (const where of ["own", "dark", "compact", "dialog"]) {
          const place = screen.getByTestId(`${brand} ${where}`),
            property = kinds.find(([kind]) => kind.test(name))![1];
          await expect(at(place, `var(${name})`, property), `${name}, ${brand} ${where}`).toBe(at(place, brandValues[brand][name]!, property));
        }
      await userEvent.keyboard("{Escape}");
    }
  },
};
