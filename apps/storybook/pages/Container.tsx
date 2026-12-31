import { CodeBlock, Heading, Link as PageLink, Provider, Table, type Brand, type Density, type Theme } from "@parfait-ui/react";
import { brands, tokens } from "@parfait-ui/tokens";
import { DocsContainer, Unstyled, type DocsContainerProps } from "@storybook/addon-docs/blocks";
import { Children, isValidElement, useEffect, useState, useSyncExternalStore, type ComponentProps, type ReactNode } from "react";
import { RouterProvider } from "react-aria-components";
import { GLOBALS_UPDATED, NAVIGATE_URL, SELECT_STORY } from "storybook/internal/core-events";
import { create } from "storybook/theming";
import { Code, idOf, Prose, textOf } from "./words";
import { knownBrand, Toolbar } from "./toolbar";
import "./page.css";

type Globals = { theme: Theme; brand: Brand; density: Density };

/** One side of a color such as `light-dark(#fff, #000)`. Storybook's own parts can't read CSS variables. */
const side = (color: string, dark: boolean) => /light-dark\((.+?), (.+)\)/.exec(color)![dark ? 2 : 1]!;
const storybookTheme = (dark: boolean, { bg, fg, border }: (typeof brands)[Brand]) =>
  create({
    base: dark ? "dark" : "light",
    appContentBg: side(bg.page, dark),
    appBg: side(bg.page, dark),
    appPreviewBg: side(bg.page, dark),
    barBg: side(bg.default, dark),
    appBorderColor: side(border.default, dark),
    textColor: side(fg.default, dark),
    colorPrimary: side(fg.accent, dark),
    colorSecondary: side(fg.accent, dark),
    fontBase: tokens.font.body,
    fontCode: tokens.font.mono,
  });
const themesOf = (brand: Brand) => ({ light: storybookTheme(false, brands[brand]), dark: storybookTheme(true, brands[brand]) });
const themes = Object.fromEntries(Object.keys(brands).map((brand) => [brand, themesOf(brand as Brand)])) as Record<Brand, ReturnType<typeof themesOf>>;

const device = matchMedia("(prefers-color-scheme: dark)");
const useDeviceIsDark = () =>
  useSyncExternalStore(
    (changed) => (device.addEventListener("change", changed), () => device.removeEventListener("change", changed)),
    () => device.matches,
  );

/** Goes to another page here without loading Storybook again. */
function go(path: string, channel: DocsContainerProps["context"]["channel"]) {
  const [, viewMode, storyId] = /^\?path=\/(docs|story)\/([\w-]+)/.exec(path) ?? [];
  if (storyId) channel.emit(SELECT_STORY, { storyId, viewMode });
  else if (path.startsWith("#")) {
    channel.emit(NAVIGATE_URL, path);
    document.getElementById(path.slice(1))?.scrollIntoView();
  } else window.open(path, "_top");
}

/** Around every docs page: follows the theme, brand and density in the toolbar, like the stories do. */
export function Container({ context, children }: DocsContainerProps & { children: ReactNode }) {
  const { channel } = context;
  const [{ theme, brand: named, density }, setGlobals] = useState(() =>
    (context as unknown as { store: { userGlobals: { get(): Globals } } }).store.userGlobals.get(),
  );
  useEffect(() => {
    const update = ({ globals }: { globals: Globals }) => setGlobals(globals);
    channel.on(GLOBALS_UPDATED, update);
    return () => channel.off(GLOBALS_UPDATED, update);
  }, [channel]);
  const brand = knownBrand(named);
  const deviceIsDark = useDeviceIsDark();
  const isDark = theme === "dark" || (theme === "system" && deviceIsDark);
  return (
    <Provider theme={theme} brand={brand} density={density}>
      <DocsContainer context={context} theme={themes[brand][isDark ? "dark" : "light"]}>
        <RouterProvider navigate={(path) => go(path, channel)} useHref={(path) => (path.startsWith("?path=") ? `./${path}` : path)}>
          <Toolbar value={{ isDark, brand, density }}>
            <Unstyled>
              <div className="page">{children}</div>
            </Unstyled>
          </Toolbar>
        </RouterProvider>
      </DocsContainer>
    </Provider>
  );
}

const heading =
  (level: 1 | 2 | 3) =>
  ({ children }: { children?: ReactNode }) => (
    <Heading level={level} id={idOf(textOf(children))}>
      {children}
    </Heading>
  );

/** The titles of a table's columns, which name it. */
const titlesIn = (node: ReactNode): string[] =>
  Children.toArray(node).flatMap((part) =>
    !isValidElement<{ children?: ReactNode }>(part) || part.type === Table.Body
      ? []
      : part.type === Table.Column
        ? [textOf(part.props.children)]
        : titlesIn(part.props.children),
  );

/** What Markdown in the guides turns into. */
export const markdown = {
  wrapper: ({ children }: { children?: ReactNode }) => <Prose as="article">{children}</Prose>,
  h1: heading(1),
  h2: heading(2),
  h3: heading(3),
  p: "p",
  ul: "ul",
  ol: "ol",
  li: "li",
  blockquote: "blockquote",
  table: ({ children }: { children?: ReactNode }) => <Table aria-label={titlesIn(children).join(", ")}>{children}</Table>,
  thead: Table.Header,
  tbody: Table.Body,
  tr: Table.Row,
  th: Table.Column,
  td: Table.Cell,
  code: Code,
  a: ({ href, children }: ComponentProps<"a">) => <PageLink href={href!}>{children}</PageLink>,
  pre: ({ children }: { children?: ReactNode }) => <CodeBlock code={textOf(children)} />,
};
