import { readFileSync } from "node:fs";
import type { Data } from "../../../packages/mcp/src/types.ts";
import * as native from "../../../packages/lint/src/native.ts";
import { ladders } from "../pages/ladders.ts";

interface Known {
  data: Data;
  /** `tokens.md`, which has a table for each group. */
  tokens: string;
  /** The code of a story, by its file and its name there. */
  codeOf: (file: string, story: string) => string;
}

const attribute = (tag: string, name: string) => new RegExp(`${name}=(?:"([^"]*)"|\\{([^}]*)\\})`).exec(tag)?.slice(1).find(Boolean) ?? "";
const table = (titles: string[], rows: string[][]) => [titles, titles.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n");

/** The time behind `sla.majors.notice`, from the file where a company sets them. */
const timeOf = (path: string) =>
  path.split(".").reduce<any>((all, key) => all?.[key], JSON.parse(readFileSync(new URL("../sla.json", import.meta.url), "utf8")));

/**
 * A guide as agents read it: Markdown, with the tables and the code that Storybook draws on the page.
 * The title is left out, because Storybook's server writes its own.
 */
export function guide(mdx: string, { data, tokens, codeOf }: Known): string {
  const files = new Map([...mdx.matchAll(/^import \* as (\w+) from "(.+)";$/gm)].map(([, name, file]) => [name!, file!]));
  const seen = new Set<string>();
  const section = (group: string, level = "##") => {
    if (seen.has(group)) return "";
    seen.add(group);
    const text = tokens.split(/^## /m).find((part) => part.startsWith(`${group}\n`))!;
    return text.replace(/^.*\n/, level ? `${level} ${group}\n` : "").trim();
  };
  const blocks: Record<string, (tag: string) => string> = {
    Meta: () => "",
    Tokens: (tag) =>
      [...attribute(tag, "groups").matchAll(/"(\w+)"/g)]
        .map(([, group]) => section(group!))
        .filter(Boolean)
        .join("\n\n"),
    // Agents get those for apps on their own pages. All of them at once would fill a conversation.
    AllTokens: () =>
      ["Color", "Spacing", "Shape and depth", "Typography", "Screen sizes"]
        .map((name) => `- ${name} (foundations-${name.toLowerCase().replaceAll(" ", "-")}--docs)`)
        .join("\n") +
      "\n\nThe raw colors behind them have one use in an app, in tokens of its own: Your own tokens (product-patterns-your-own-tokens--docs). `packages/tokens/src/primitive.tokens.json` has them, and `brand/` beside it has what each brand changes.\n\nThe tokens of single components, each following the one beside it until a brand sets it:\n\n" +
      section("component", ""),
    AllIcons: () => {
      const source = readFileSync(new URL("../../../packages/icons/src/index.ts", import.meta.url), "utf8");
      return [...source.matchAll(/const (Icon\w+) = /g)].map(([, name]) => name).join(", ");
    },
    Distances: () => section("gap", ""),
    Screens: () => section("screen", ""),
    ContrastTable: () => section("Contrast", ""),
    HtmlTable: (tag) => {
      const of = attribute(tag, "of") as "elements" | "inputs";
      return table(
        ["HTML", "Component"],
        Object.entries(native[of]).map(([name, use]) => [of === "inputs" ? `\`<input type="${name}">\`` : `\`<${name}>\``, use]),
      );
    },
    Ladder: (tag) => {
      const name = (token: string) => (token ? `\`${token}\`` : "None");
      return table(
        ["What", "Where", "Rest", "Hovered", "Pressed"],
        ladders[attribute(tag, "of") as keyof typeof ladders].map((s) => [s.what, s.where, name(s.rest), name(s.hovered), name(s.pressed)]),
      );
    },
    AllDecisions: () =>
      data.decisions
        .map((d) =>
          [
            `## ${d.title}`,
            d.decision,
            `**Why:** ${d.why}`,
            `**The price:**\n\n${d.tradeoffs.map((t) => `- ${t}`).join("\n")}`,
            `**Not chosen:**\n\n${d.alternatives.map((a) => `- ${a.option}: ${a.whyNot}`).join("\n")}`,
          ].join("\n\n"),
        )
        .join("\n\n"),
    Preview: (tag) => {
      const [name, story] = attribute(tag, "of").split(".");
      return `\`\`\`tsx\n${/code=\{`([^`]+)`\}/.exec(tag)?.[1] ?? codeOf(files.get(name!)!, story!)}\n\`\`\``;
    },
  };
  return mdx
    .split(/^(```[\s\S]*?^```)$/m)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(/^import .+;\n/gm, "")
            .replace(/^\{\/\*.*\*\/\}\n/gm, "")
            .replace(/^# .+\n/m, "")
            .replace(/^<([A-Z]\w*)\b.*\/>$/gm, (tag, name: string) => blocks[name]?.(tag) ?? tag)
            .replace(/\{sla\.([\w.]+)\}/g, (_, path: string) => timeOf(path))
            .replace(/\?path=\/story\//g, "")
            // Pages by the name that finds them here.
            .replace(
              /\[([^\]]+)\]\(\?path=\/docs\/([\w-]+)--docs\)/g,
              (_, text: string, id: string) =>
                `${text} (${/^(getting-started|foundations|product-patterns|governance|patterns)\b/.test(id) ? `${id}--docs` : id})`,
            ),
    )
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** What a guide is about: its first sentence. */
export const summaryOf = (markdown: string) => /^(?!```|[#|<-]|\d+\. )(.+?\.)(?= |$)/m.exec(markdown)?.[1];
