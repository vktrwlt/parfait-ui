import { Box, Provider, type Density, type Theme } from "@parfait-ui/react";
import { brandInfo, defaultBrand } from "@parfait-ui/tokens";
import type { Preview } from "@storybook/react-vite";
import type { ArgTypesEnhancer } from "storybook/internal/types";
import { parameters } from "../utils/docs";
import { widthOf } from "../utils/widths";
import { ComponentPage } from "../pages/ComponentPage";
import { Container, markdown } from "../pages/Container";
import { knownBrand } from "../pages/toolbar";

// An open dialog or popover takes the focus, as it should. But beside the story are its controls, and
// people must be able to type there. So a story can only move the focus while someone is in it, or while it runs steps.
let hasSteps = false;
if (window.parent !== window) {
  const focus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (options) {
    if (hasSteps || document.hasFocus()) focus.call(this, options);
  };
}

/** A playground says in which order its controls go. */
const inOrder: ArgTypesEnhancer = Object.assign(
  ({ argTypes, parameters: { controls } }: Parameters<ArgTypesEnhancer>[0]) =>
    Array.isArray(controls?.include)
      ? Object.fromEntries((controls.include as string[]).filter((name) => argTypes[name]).map((name) => [name, argTypes[name]!]))
      : argTypes,
  { secondPass: true },
);

export default {
  tags: ["autodocs"],
  beforeEach: ({ title }) => {
    hasSteps = title.startsWith("Steps/");
  },
  parameters: {
    ...parameters,
    docs: {
      ...parameters.docs,
      container: Container,
      page: ComponentPage,
      components: markdown,
      toc: { title: "On this page", headingSelector: "h2, h3", ignoreSelector: '.docs-story *, [data-slot="disclosure"] *' },
    },
    layout: "centered",
    // The page background comes from the theme.
    backgrounds: { disable: true },
    a11y: { test: "error" },
  },
  argTypesEnhancers: [inOrder],
  initialGlobals: { theme: "system", brand: defaultBrand, density: "normal" },
  globalTypes: {
    brand: {
      description: "The colors of the brand",
      toolbar: {
        title: "Brand",
        icon: "paintbrush",
        dynamicTitle: true,
        items: Object.entries(brandInfo).map(([value, { title }]) => ({ value, title })),
      },
    },
    density: {
      description: "How much space components have",
      toolbar: {
        title: "Density",
        icon: "component",
        dynamicTitle: true,
        items: [
          { value: "compact", title: "Compact" },
          { value: "normal", title: "Normal" },
          { value: "comfortable", title: "Comfortable" },
        ],
      },
    },
    theme: {
      description: "Light or dark mode",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "system", title: "System" },
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
  },
  decorators: [
    // Stories in the middle are as wide as what is in them, and full screens fill it.
    (Story, { parameters, title }) => {
      const width = widthOf(title);
      if (parameters.layout !== "padded") return <Story />;
      return width === "content" ? (
        <Box style={{ width: "fit-content", maxWidth: "100%" }}>
          <Story />
        </Box>
      ) : (
        <Box maxWidth={width}>
          <Story />
        </Box>
      );
    },
    (Story, { globals }) => (
      <Provider theme={globals.theme as Theme} brand={knownBrand(globals.brand)} density={globals.density as Density}>
        <Story />
      </Provider>
    ),
  ],
} satisfies Preview;
