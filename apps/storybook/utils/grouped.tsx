import { Heading, Stack } from "@parfait-ui/react";
import type { StoryObj } from "@storybook/react-vite";
import { createElement, type ComponentType, type ReactNode } from "react";
import { widthOf } from "./widths";
import { codeOf, examplesIn, findComponent, isWhole, titleOf } from "../pages/words";

type Annotations = { args?: object; parameters?: object; render?: (args: object, context: never) => ReactNode };
/** A file such as `Button.doc.stories.tsx`. */
type DocFile = { default: Annotations & { title: string; component?: unknown } } & Record<string, unknown>;

/** The stories of a group in the component's metadata, such as "Appearance", together under a header each. */
export function grouped(doc: DocFile, component: string, group: string): StoryObj {
  const names = Object.keys(examplesIn(component, group));
  const examples = names.map((name) => ({ title: titleOf(name), story: doc[name] as Annotations }));
  /** One example. Has no props, or Storybook would write them all out as code. */
  const shown = examples.map(({ title, story }) => {
    const args = { ...doc.default.args, ...story.args };
    const render = (story.render ?? doc.default.render) as ((args: object) => ReactNode) | undefined;
    return { title, Example: () => (render ? render(args) : createElement(doc.default.component as ComponentType, args)) };
  });
  const code = examples.map(({ title, story }) => `// ${title}\n${codeOf(story, findComponent(component)!) ?? originalOf(story)}`).join("\n\n");
  // Each as wide as itself, not as the widest one.
  const style = widthOf(doc.default.title) === "content" ? { width: "fit-content", maxWidth: "100%" } : undefined;
  const Examples = () => (
    <Stack gap="section">
      {shown.map(({ title, Example }) => (
        <Stack key={title} as="section" gap="content">
          {!isWhole(group, names) && (
            <Heading level={2} size="title">
              {title}
            </Heading>
          )}
          <div style={style}>
            <Example />
          </div>
        </Stack>
      ))}
    </Stack>
  );
  return {
    parameters: { layout: "padded", controls: { disable: true }, docs: { source: { code, language: "tsx" } } },
    render: () => <Examples />,
  };
}

const originalOf = (story: Annotations) =>
  (story.parameters as { docs?: { source?: { originalSource?: string } } } | undefined)?.docs?.source?.originalSource ?? "";
