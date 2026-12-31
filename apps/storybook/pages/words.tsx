import { Heading, Link, List as Points, Stack } from "@parfait-ui/react";
import { Children, Fragment, isValidElement, type ReactNode } from "react";
import "./prose.css";
import { storyNameFromExport } from "storybook/internal/csf";
import decisionList from "../../../packages/react/decisions.json";
import data from "../../../packages/react/docs/code.json";
import type { Component, Data } from "../../../packages/mcp/src/types";
import { brandInfo } from "@parfait-ui/tokens";
import type { ComponentMetadata } from "../../../packages/react/src/metadata";
import { wholeMetadata } from "../../../scripts/docs/whole-metadata.mjs";

/** Each metadata file itself, so a page follows when one is saved. */
const metadata = import.meta.glob<ComponentMetadata>("../../../packages/react/src/*/*.metadata.ts", { eager: true, import: "default" });

/** Everything known about each component: its metadata, and its props and examples, which are read from the code. */
export const components = (data.components as unknown as Omit<Component, "metadata">[]).map((c): Component => {
  const whole = wholeMetadata(metadata[`../../../packages/react/src/${c.name}/${c.name}.metadata.ts`]!, c.parts[0]!.props);
  // Each brand says in its own file what it is.
  if (c.name === "Provider")
    whole.variants = { ...whole.variants, brand: Object.fromEntries(Object.entries(brandInfo).map(([brand, { description }]) => [brand, description])) };
  return { ...c, metadata: whole };
});
export const decisions = decisionList as unknown as Data["decisions"];
export const { contrast } = data as unknown as Data;
export const findComponent = (name: string) => components.find((c) => c.name === name);

/** The component's own examples, and the whole forms and pages some stories show. */
export const allExamples = (component: Component) => [...component.examples, ...data.patterns];

/** The examples in one group of a component's metadata, by name. */
export const examplesIn = (component: string, group: string) => findComponent(component)!.metadata.examples[group]!;
/** The story `WithIcon` as we write titles: "With icon". */
export const titleOf = (key: string) =>
  storyNameFromExport(key)
    .replace(/(?<= )(A\b|[A-Z](?=[a-z]))/g, (letter) => letter.toLowerCase())
    .replace(/^Html$/, "HTML");
/** One example for all of a group, so "Size" needs no "Sizes" under it. */
export const isWhole = (group: string, names: string[]) => names.length === 1 && [group, group.replace(/y$/, "ie") + "s"].includes(names[0]!);

const plain = (text: string) => text.toLowerCase().replaceAll(" ", "-");
/** The address of a page here, such as "Getting started/Installation". */
export const pagePath = (title: string) => `?path=/docs/${title.split("/").map(plain).join("-")}--docs`;
export const componentPath = (name: string) => pagePath(`${findComponent(name)!.group}/${name}`);

export const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) => (isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : String(child)))
    .join("");
export const idOf = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, "-")
    .replace(/^-|-$/g, "");

/** Code in a sentence. The name of a component leads to its page. */
export function Code({ children, here }: { children: ReactNode; here?: string }) {
  const name = /^<?([A-Z]\w*)(\.[A-Z]\w*)?( \/)?>?$/.exec(textOf(children))?.[1] ?? "";
  const code = <code>{children}</code>;
  return findComponent(name) && name !== here ? <Link href={componentPath(name)}>{code}</Link> : code;
}

/** A sentence in which `backticks` mark code. */
export function Words({ children, here }: { children: string; here?: string }) {
  return children.split(/`([^`]+)`/).map((part, i) => <Fragment key={i}>{i % 2 ? <Code here={here}>{part}</Code> : part}</Fragment>);
}

/** A part of a page. Its title shows in the list of contents. */
export function Section({ title, level = 2, children }: { title: string; level?: 2 | 3 | 4; children: ReactNode }) {
  return (
    <Stack as="section" gap="content">
      <Heading level={level} id={idOf(title)}>
        {title}
      </Heading>
      {children}
    </Stack>
  );
}

/** Plain HTML, such as a guide's text, with the space between its parts. Only for these pages. */
export const Prose = ({ as: Tag = "div", children }: { as?: "div" | "article"; children?: ReactNode }) => <Tag className="prose">{children}</Tag>;

export const List = ({ items, here }: { items: string[]; here?: string }) => (
  <Prose>
    <Points
      items={items.map((item) => (
        <Words here={here}>{item}</Words>
      ))}
    />
  </Prose>
);

/** What to copy: the file behind a story when it shows one of the examples agents get, or else its JSX. */
export function codeOf(story: { parameters?: { docs?: { source?: { originalSource?: string } } } }, component: Component) {
  const source = String(story.parameters?.docs?.source?.originalSource ?? "").replaceAll("\r\n", "\n");
  return (
    allExamples(component).find((e) => [...e.code.matchAll(/export function (\w+)/g)].some(([, made]) => new RegExp(`<${made}\\b`).test(source)))?.code ??
    jsxIn(source)
  );
}

/** The JSX in `{ render: () => (<Alert />) }`. Nothing when a story does more, and Storybook writes the code. */
function jsxIn(source: string) {
  const jsx = /render: \(\) => \(?\s*(<[\s\S]*>)\s*\)?,?\s*\}$/.exec(source)?.[1];
  if (!jsx) return undefined;
  const lines = jsx.split("\n");
  const indent = Math.min(
    ...lines
      .slice(1)
      .filter((line) => line.trim())
      .map((line) => line.search(/\S/)),
  );
  return lines.map((line, i) => (i ? line.slice(indent) : line)).join("\n");
}
