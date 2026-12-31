import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { search } from "./search.js";
import type { Component, Data, Decision, Example, Part, Prop } from "./types.js";

const reply = (text: string, isError = false) => ({
  content: [{ type: "text" as const, text }],
  ...(isError && { isError }),
});

const readOnly = { readOnlyHint: true, openWorldHint: false };
const normal = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** How many single-letter edits turn one word into another. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j]! + 1, next[j - 1]! + 1, row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length]!;
}

function closest(word: string, options: string[]) {
  const [best] = options.map((option) => ({ option, d: distance(normal(word), normal(option)) })).sort((a, b) => a.d - b.d);
  return best && best.d <= Math.max(1, Math.floor(word.length / 3)) ? best.option : undefined;
}

/** What to do about things this system doesn't have. */
const missing: Record<string, string> = {
  icon: 'Icons are in a package of their own, @parfait-ui/icons, such as `import { IconSearch } from "@parfait-ui/icons"`. The guide foundations-icons--docs lists them.',
  chart: "Use a Table for the numbers, or a chart library.",
  markdown: "Turn it into Heading, Text, List and Link with the `components` option of a Markdown library, in a Stack.",
  prose: "Use Stack with named gaps, Heading and Text.",
  chat: "Build it from Stack, Card, Avatar and Text.",
};
/** Other names people try for a prop, and our words for it. */
const otherWords: Record<string, string[]> = {
  variant: ["appearance", "tone"],
  severity: ["tone"],
  intent: ["tone", "appearance"],
  colorScheme: ["tone", "appearance"],
  spacing: ["gap"],
  alignItems: ["align"],
  justifyContent: ["justify"],
  error: ["errorMessage"],
  helperText: ["description"],
  disabled: ["isDisabled"],
  loading: ["isPending", "isLoading"],
};

function findMissing(words: string) {
  // Word by word: "each attachment" has "chat" in it. "PieChart" is two words, and "flowchart" and "chatbot" count too.
  const all =
    words
      .replace(/(?<=[a-z])(?=[A-Z])/g, " ")
      .toLowerCase()
      .match(/[a-z]+/g) ?? [];
  const name = Object.keys(missing).find((m) => all.some((w) => w.startsWith(m) || w.replace(/s$/, "").endsWith(m)));
  return name && `This design system has no ${name}. ${missing[name]}`;
}

function findComponent(data: Data, name: string): Component | undefined {
  const wanted = normal(name.split(".")[0]!);
  const find = (n: string) => data.components.find((c) => normal(c.name) === normal(n));
  return find(wanted) ?? data.components.find((c) => c.metadata.aiHints.aliases.some((alias) => normal(alias) === wanted));
}

/** The names of colors, with `neutralHovered` and `neutralPressed` said once for all, since they are most of the list. */
function shortType(type: string): string {
  const state = /^"(\w+)(?:Hovered|Pressed)"$/,
    all = type.split(" | "),
    kept = all.filter((one) => {
      const [, name] = state.exec(one) ?? [];
      return !name || !all.includes(`"${name}"`);
    });
  return all.length - kept.length > 3
    ? `${kept.join(" | ")}, and most with Hovered or Pressed after it, such as ${all.find((one) => !kept.includes(one))}`
    : type;
}
const propLine = (name: string, p: Prop, type = shortType(p.type)) =>
  `- ${name}${p.required ? " (required)" : ""}: ${type}${p.default ? ` = ${p.default}` : ""}${p.description ? `. ${p.description}` : ""}`;

/** `explained` holds what this answer said already, so the same words don't come back for every part. */
function partText(part: Part, explained = new Set<string>()) {
  // The guide explains these two once, so here their names are enough.
  const own = Object.entries(part.props).filter(([n, p]) => !["className", "data-testid"].includes(n) && (p.own || p.required));
  const rest = Object.keys(part.props).filter((n) => !own.some(([o]) => o === n));
  /** The first prop with each long type. Those after it only name that one. */
  const types = new Map<string, string>();
  return [
    `## ${part.name}`,
    part.description,
    ...own.map(([n, p]) => {
      const same = types.get(p.type);
      if (!same && p.type.length > 40) types.set(p.type, n);
      const line = propLine(n, p, same && `as ${same}`);
      if (explained.has(line)) return `- ${n}: as above`;
      if (p.description) explained.add(line);
      return line;
    }),
    ...(rest.length ? [`More props: ${rest.join(", ")}`] : []),
  ].join("\n");
}

/** Only what isn't plain from the props: what must not go in it, and what may in its children. */
function contentsText({ metadata: m }: Component) {
  const children = m.composition.slots.children;
  const never = Object.entries(m.composition.never ?? {});
  return [
    ...(children ? [`Holds: ${children.join(", ")}.`] : []),
    ...(never.length ? [`Never in it: ${never.map(([name, why]) => `${name} (${why})`).join("; ")}.`] : []),
  ];
}

const decisionText = (d: Decision) =>
  `## ${d.title}\n${d.decision}\nWhy: ${d.why}\nThe price: ${d.tradeoffs.join(". ")}.\n${d.alternatives.map((a) => `Not chosen: ${a.option}. ${a.whyNot}.`).join("\n")}`;

const guidanceText = (component: Component) => {
  const m = component.metadata,
    contents = contentsText(component);
  return [
    `## When to use\nUse for: ${m.usage.useCases.join("; ")}.\n${Object.entries(m.related)
      .map(([name, when]) => `Use ${name} for ${when}.`)
      .join(" ")}`,
    `## Avoid\n${m.usage.antiPatterns.map((a) => `- ${a.scenario}. Instead: ${a.alternative}.`).join("\n")}`,
    `## Choices and states\n${Object.entries(m.examples)
      .map(
        ([group, all]) =>
          `${group}:\n${Object.entries(all)
            .map(([name, e]) => {
              const choices = e.shows && m.variants?.[e.shows];
              return `- ${e.shows ?? name}: ${e.when}${
                choices
                  ? ` ${Object.entries(choices)
                      .map(([choice, purpose]) => `${choice} (${purpose})`)
                      .join("; ")}`
                  : ""
              }`;
            })
            .join("\n")}`,
      )
      .join("\n")}`,
    `## Accessibility and writing\n${[...m.accessibility.notes, ...(m.content ?? [])].map((n) => `- ${n}`).join("\n")}`,
    ...(contents.length ? [`## What goes in it\n${contents.join("\n")}`] : []),
  ].join("\n\n");
};

const exampleText = (e: Example) => `${e.title}\n\`\`\`tsx\n${e.code}\n\`\`\``;

export function createServer(data: Data, source: "installed" | "bundled" = "bundled") {
  const names = data.components.map((c) => c.name);
  const allExamples = [...data.components.flatMap((c) => c.examples), ...data.patterns];

  const server = new McpServer(
    { name: "parfait", version: data.version },
    {
      instructions: `${data.guide}

These docs describe @parfait-ui/react ${data.version}${
        source === "installed" ? ", the version installed in this project." : ". The project's own copy was not found, so the installed version may differ."
      }`,
    },
  );

  server.registerTool(
    "list_components",
    {
      description:
        "List every component in the design system with a one-line description, plus the names of the ready-made examples. Start here to see what exists before building UI.",
      inputSchema: z.object({}),
      annotations: readOnly,
    },
    async () =>
      reply(
        [
          ...[...new Set(data.components.map((c) => c.group))]
            .sort()
            .flatMap((g) => [`${g}:`, ...data.components.filter((c) => c.group === g).map((c) => `- ${c.name}: ${c.parts[0].description.split("\n")[0]}`)]),
          "",
          "Examples:",
          ...allExamples.map((e) => `- ${e.name}: ${e.title}`),
        ].join("\n"),
      ),
  );

  server.registerTool(
    "find_component",
    {
      description:
        "Find the right component for a need, in plain words. Use this when you know what the person should be able to do, but not which component does it.",
      inputSchema: z.object({
        need: z.string().describe('One need at a time, such as "pick several tags" or "say that saving failed"'),
      }),
      annotations: readOnly,
    },
    async ({ need }) => {
      const instead = findMissing(need);
      const found = search(data.components, need).slice(0, 3);
      if (!found.length) return reply(instead ?? `Nothing matches "${need}". See list_components.`, true);
      return reply(
        [
          ...(instead ? [instead] : []),
          ...found.map(
            (c) =>
              `${c.name}: ${c.parts[0].description.split("\n")[0]}\n  Use for: ${c.metadata.usage.useCases.join("; ")}.\n  Instead: ${Object.entries(
                c.metadata.related,
              )
                .map(([name, when]) => `${name} for ${when}`)
                .join("; ")}.`,
          ),
          "Read the one you pick with get_component.",
        ].join("\n\n"),
      );
    },
  );

  server.registerTool(
    "get_component",
    {
      description:
        "Get one component: how to import it, when to use it, what to avoid, its main props, an example, and its parts for unusual cases. Read this before using a component for the first time. Inherited props are listed by name only; pass their names in `props` to get types and descriptions.",
      inputSchema: z.object({
        name: z.string().describe('Component name, such as "Button" or "Dialog"'),
        props: z.array(z.string()).optional().describe('Return only these props, in full. Example: ["isInvalid", "validate"]'),
      }),
      annotations: readOnly,
    },
    async ({ name, props }) => {
      const component = findComponent(data, name);
      if (!component) {
        const instead = findMissing(name);
        if (instead) return reply(instead, true);
        const guess = closest(name, names);
        return reply(`There is no "${name}" in this design system.${guess ? ` Did you mean ${guess}?` : ""} Available: ${names.join(", ")}.`, true);
      }
      // Such as `Command.Dialog`: set up with props too, so not a part to place by hand.
      const isReady = (part: Part) => part === component.parts[0] || "items" in part.props;
      if (props?.length) {
        const lines = props.map((wanted) => {
          const found = [...component.parts, ...component.shapes].filter((p) => p.props[wanted]);
          if (found.length) return found.map((p) => `${p.name} ${propLine(wanted, p.props[wanted]!).slice(2)}`).join("\n");
          const holder = component.parts.find((p) => p.also.includes(wanted));
          if (holder) return `${holder.name} ${wanted}: accepted, with its usual React or React Aria type.`;
          const ours = otherWords[wanted]?.find((word) => component.parts[0]!.props[word]);
          if (ours) return `${component.name} has no "${wanted}". Here that is ${propLine(ours, component.parts[0]!.props[ours]!).slice(2)}`;
          const guess = closest(
            wanted,
            component.parts.flatMap((p) => Object.keys(p.props)),
          );
          return `${component.name} has no documented prop "${wanted}".${guess ? ` Did you mean ${guess}?` : ""}`;
        });
        return reply(lines.join("\n"));
      }
      const part = component.parts.slice(1).find((p) => normal(p.name) === normal(name));
      if (part && !isReady(part))
        return reply(
          `import { ${component.name} } from "@parfait-ui/react";\n\nA part to place by hand, only for ${component.metadata.composition?.lastResort}. Otherwise use the props of ${component.name}.\n\n${partText(part)}`,
        );
      const [first, ...others] = component.examples;
      const ready = component.parts.filter(isReady);
      const explained = new Set<string>();
      const byHand = component.parts.filter((part) => !isReady(part));
      return reply(
        [
          `import { ${component.name} } from "@parfait-ui/react";`,
          guidanceText(component),
          ...ready.map((p) => partText(p, explained)),
          ...component.shapes.map((p) => partText(p, explained)),
          ...(first ? [`## Example\n${exampleText(first)}`] : []),
          ...(others.length ? [`More examples, from get_examples: ${others.map((e) => `${e.name} (${e.title})`).join("; ")}`] : []),
          ...(byHand.length
            ? [
                `# Parts, as a last resort\nPlace them by hand, as \`children\`, only for ${component.metadata.composition?.lastResort}. For their props, get "${byHand[0]!.name}".\n\`\`\`tsx\n${component.metadata.composition?.anatomy}\n\`\`\``,
              ]
            : []),
        ].join("\n\n"),
      );
    },
  );

  server.registerTool(
    "get_examples",
    {
      description: "Get complete, type-checked code examples. Use this for whole pieces of UI, such as a form, a confirmation or a loading button.",
      inputSchema: z.object({
        query: z.string().describe('An example name from list_components, a component name, or words such as "form" or "loading"'),
      }),
      annotations: readOnly,
    },
    async ({ query }) => {
      const instead = findMissing(query);
      const exact = allExamples.find((e) => e.name === query.trim());
      const words = query
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length > 2);
      const score = (e: Example) =>
        words.reduce((sum, w) => {
          if (e.name.toLowerCase().includes(w)) return sum + 3;
          if (e.title.toLowerCase().includes(w)) return sum + 2;
          return sum + (e.code.toLowerCase().includes(w) ? 1 : 0);
        }, 0);
      const found = exact
        ? [exact]
        : allExamples
            .map((e) => ({ e, s: score(e) }))
            .filter(({ s }) => s > 0)
            .sort((a, b) => b.s - a.s)
            .slice(0, 2)
            .map(({ e }) => e);
      return found.length
        ? reply([...(instead ? [instead] : []), ...found.map(exampleText)].join("\n\n"))
        : reply(`${instead ?? `No example matches "${query}".`} Available: ${allExamples.map((e) => e.name).join(", ")}.`, true);
    },
  );

  const groups = Object.keys(data.tokens) as [string, ...string[]];
  /** What goes on what, for a group of colors. A fill lists what may stand on it, and a text or a line where it may stand. */
  const pairsOf = (group: string) => {
    // "--parfait-", or what a copy of the system calls it.
    const [prefix] = data.tokens.bg![0]!.name.split("bg-");
    const variable = (id: string) => `${prefix}${id.replace(".", "-").replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
    const isFill = group === "bg";
    const pairs = new Map<string, Set<string>>();
    for (const { color, on } of data.contrast.filter((c) => (isFill ? c.on : c.color).startsWith(`${group}.`))) {
      const [from, to] = isFill ? [on, color] : [color, on];
      pairs.set(from, (pairs.get(from) ?? new Set()).add(variable(to)));
    }
    if (!pairs.size) return [];
    return [
      `\n${isFill ? "What is easy to read or see on each" : "Where each is easy to read or see"}, measured in light and dark. Use these pairs:`,
      ...[...pairs].map(([from, to]) => `- ${isFill ? "on " : ""}${variable(from)}${isFill ? "" : " on"}: ${[...to].join(", ")}`),
    ];
  };
  server.registerTool(
    "get_tokens",
    {
      description:
        "Get the CSS variables for colors, spacing, radius, fonts and shadows, and the screen widths: what each is for, when to use another, and which colors go together. Use them for layout and your own CSS instead of raw values.",
      inputSchema: z.object({
        group: z.enum(groups).optional().describe("Only this group. Leave out for all."),
      }),
      annotations: readOnly,
    },
    async ({ group }) =>
      reply(
        (group ? [group] : groups)
          .map((g) =>
            [
              `## ${g}`,
              ...(data.tokenNotes?.[g] ? [data.tokenNotes[g]] : []),
              ...data.tokens[g]!.map(
                (t) =>
                  `- ${t.name}: ${t.purpose ? `${t.purpose} ` : ""}${t.light ? `${t.light} light, ${t.dark} dark` : t.compact ? `${t.compact} compact, ${t.value} normal, ${t.comfortable} comfortable` : t.value}`,
              ),
              // Asked for all of them, once is enough.
              ...(group || g === "bg" ? pairsOf(g) : []),
            ].join("\n"),
          )
          .join("\n\n"),
      ),
  );

  server.registerTool(
    "get_decisions",
    {
      description: "Get why the design system is as it is, what that costs and what was not chosen. Use it before suggesting a change to the system.",
      inputSchema: z.object({
        component: z.string().optional().describe("Only what concerns this component. Leave out for all."),
      }),
      annotations: readOnly,
    },
    async ({ component }) => {
      const found = component ? findComponent(data, component) : undefined;
      if (component && !found) return reply(`There is no "${component}" in this design system.`, true);
      const texts = data.decisions.filter((d) => !found || d.components.includes(found.name)).map(decisionText);
      return reply(texts.length ? texts.join("\n\n") : `Nothing about ${found!.name} in particular. Leave out \`component\` for what holds everywhere.`);
    },
  );

  return server;
}
