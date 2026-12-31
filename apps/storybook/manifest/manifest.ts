import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ComponentsManifest, Manifests } from "storybook/internal/types";
import type { Data } from "../../../packages/mcp/src/types.ts";
import { codeFor } from "./code.ts";
import { guide, summaryOf } from "./guides.ts";

interface Doc {
  id: string;
  name: string;
  title?: string;
  path?: string;
  content?: string;
  summary?: string;
}

const here = fileURLToPath(new URL("..", import.meta.url));
const docs = new URL("../../../packages/react/docs/", import.meta.url);
const text = async (file: string) => (await readFile(new URL(file, docs), "utf8")).replaceAll("\r\n", "\n");
const kebab = (name: string) => name.replace(/[A-Z]/g, (letter, i: number) => (i ? "-" : "") + letter.toLowerCase());
const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
/** As many stories as Storybook's server shows whole with a component. Of the others it gives the names. */
const shownWhole = 3;

/** What Storybook's own MCP server says: the pages that `pnpm build` makes, so it never differs from ours. */
export async function manifests(made: Manifests = {}): Promise<Manifests> {
  if (!made.components) return made;
  const data = JSON.parse(await text("data.json")) as Data;
  const known = new Map(data.components.map((c) => [c.name, c]));
  const all = Object.entries((made.components as ComponentsManifest).components);
  const ids = new Map(all.map(([id, entry]) => [entry.name, id]));
  const codeOf = (path: string, story: { name: string; snippet?: string }, component = "") =>
    codeFor(join(here, path), story.snippet ?? "", component, data.components.flatMap((c) => c.examples).concat(data.patterns));

  const components = await Promise.all(
    all
      .filter(([, entry]) => known.has(entry.name))
      .map(async ([id, entry]) => {
        const component = known.get(entry.name)!;
        const page = await text(`components/${kebab(component.name)}.md`);
        const { description } = component.parts[0];
        const when = new Map(
          Object.values(component.metadata.examples)
            .flatMap(Object.entries)
            .map(([name, example]) => [plain(name), example.when]),
        );
        const stories = entry.stories.map((story) => ({
          ...story,
          snippet: codeOf(entry.path, story, component.name),
          description: when.get(plain(story.name)) ?? story.description,
        }));
        // The first stories are shown under the page, so an example they show isn't there twice.
        const shown = stories.slice(0, shownWhole).map((story) => story.snippet);
        const isShown = (code: string) => shown.some((snippet) => snippet.includes(code.slice(code.indexOf("\nexport "))));
        const guidance = component.examples
          .filter((e) => isShown(e.code))
          .reduce((rest, e) => rest.replace(`### ${e.title}\n\n\`\`\`tsx\n${e.code}\n\`\`\`\n\n`, () => ""), page.slice(page.indexOf("## When to use it")));
        return [
          id,
          {
            ...entry,
            error: undefined,
            import: `import { ${component.name} } from "@parfait-ui/react";`,
            summary: description.split("\n")[0],
            description,
            // Related components, by the name that finds them here.
            apiDescription: guidance
              .replace(/^## Examples\n\n(?=## )/m, "")
              .replace(/\[(\w+)\]\([a-z-]+\.md\)/g, (_, name: string) => (ids.has(name) ? `${name} (${ids.get(name)})` : name)),
            stories,
          },
        ] as const;
      }),
  );

  // A guide with stories of its own is with those, where nobody looks for a guide.
  const guides = [
    ...Object.values((made.docs as { docs: Record<string, Doc> } | undefined)?.docs ?? {}),
    ...all.flatMap(([, entry]) => Object.values((entry as { docs?: Record<string, Doc> }).docs ?? {})),
  ];
  const pieces = {
    data,
    tokens: await text("tokens.md"),
    codeOf: (file: string, name: string) => {
      const entry = all.map(([, e]) => e).find((e) => e.path.includes(file.replace(/^(\.\.\/)+/, "")))!;
      const story = entry.stories.find((s) => plain(s.name) === plain(name))!;
      return codeOf(entry.path, story);
    },
  };
  const patterns = (await text("patterns.md")).replace(/^# .+\n+/, "");
  const pages: Doc[] = [
    ...guides.map((doc) => {
      const content = guide((doc.content ?? "").replaceAll("\r\n", "\n"), pieces);
      return { ...doc, content, summary: summaryOf(content) };
    }),
    {
      id: "patterns--docs",
      name: "Docs",
      title: "Patterns/Page examples",
      path: "./stories/Patterns.stories.tsx",
      content: patterns,
      summary: summaryOf(patterns),
    },
  ];
  return {
    ...made,
    components: { ...made.components, components: Object.fromEntries(components) },
    docs: { v: 0, docs: Object.fromEntries(pages.map((doc) => [doc.id, doc])) },
  };
}
