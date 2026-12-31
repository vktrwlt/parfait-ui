import { Stack, Table, Text } from "@parfait-ui/react";
import type { ReactNode } from "react";
import data from "../../../packages/react/docs/code.json";
import type { Data, Token } from "../../../packages/mcp/src/types";
import * as native from "../../../packages/lint/src/native";
import { useSides } from "./toolbar";
import { Section, Words } from "./words";

export const { tokens, tokenNotes } = data as unknown as Data;
export const titles: Record<string, string> = {
  bg: "Fills",
  fg: "Text and icons",
  border: "Lines",
  space: "Space scale",
  sizing: "Size scale",
  radius: "Corners",
  inset: "Space inside",
  gap: "Gaps",
  size: "Sizes",
  width: "Widths",
  font: "Fonts",
  fontSize: "Text sizes",
  fontWeight: "Text weights",
  lineHeight: "Line heights",
  letterSpacing: "Letter spacing",
  opacity: "Opacity",
  zIndex: "What stands over what",
  duration: "Durations",
  easing: "Easing",
  shadow: "Shadows",
  screen: "Screen widths",
};

/** Keeps a shape level with the first line of text beside it. A shape alone has no letters to line up. */
export const Level = ({ children }: { children: ReactNode }) => (
  <Stack direction="row" gap={0} align="baseline">
    {"\u200b"}
    <span style={{ alignSelf: "center" }}>{children}</span>
  </Stack>
);

/** Shows a token as what it is. */
function Sample({ group, name }: { group: string; name: string }) {
  const value = `var(${name})`;
  const box = { display: "block", width: 40, height: 24, borderRadius: 4, border: "1px solid var(--parfait-border-default)" };
  if (group === "bg")
    return (
      <Level>
        <span style={{ ...box, background: value }} />
      </Level>
    );
  if (group === "fg")
    return (
      <span
        style={{
          color: value,
          background: /on-primary/.test(name)
            ? "var(--parfait-bg-primary)"
            : /on-accent/.test(name)
              ? "var(--parfait-bg-accent)"
              : /on-danger/.test(name)
                ? "var(--parfait-bg-danger)"
                : /on-inverse/.test(name)
                  ? "var(--parfait-bg-inverse)"
                  : undefined,
          paddingInline: 6,
          fontWeight: 600,
        }}
      >
        Aa
      </span>
    );
  if (group === "border")
    return (
      <Level>
        <span style={{ ...box, border: `2px solid ${value}` }} />
      </Level>
    );
  if (group === "radius")
    return (
      <Level>
        <span style={{ ...box, height: 32, background: "var(--parfait-bg-accent-subtle)", borderColor: "var(--parfait-border-accent)", borderRadius: value }} />
      </Level>
    );
  if (group === "shadow")
    return (
      <Level>
        <span style={{ ...box, border: 0, background: "var(--parfait-bg-default)", boxShadow: value }} />
      </Level>
    );
  if (["space", "sizing", "gap", "inset"].includes(group))
    return (
      <Level>
        <span style={{ display: "block", width: value, height: 16, background: "var(--parfait-bg-accent)" }} />
      </Level>
    );
  if (group === "fontSize") return <span style={{ fontSize: value, lineHeight: 1.2 }}>Aa</span>;
  if (group === "fontWeight") return <span style={{ fontWeight: value }}>Aa</span>;
  if (group === "font") return <span style={{ fontFamily: value }}>Aa</span>;
  return null;
}

const columns = (t: Token): [string, string][] =>
  t.light
    ? [
        ["Light", t.light],
        ["Dark", t.dark!],
      ]
    : t.compact
      ? [
          ["Compact", t.compact],
          ["Normal", t.value!],
          ["Comfortable", t.comfortable!],
        ]
      : [["Value", t.value!]];
/** "var(--parfait-space-4)" to what it is, "16px". */
export const sizes = new Map(
  Object.values(tokens)
    .flat()
    .map((t) => [`var(${t.name})`, t.value]),
);
/** A size, and the step of the scale it comes from. */
const Size = ({ of }: { of: string }) => {
  const [, scale, step] = /^var\(--parfait-(space|sizing)-([\d_]+)\)$/.exec(of) ?? [];
  return (
    <Stack gap="title">
      <span>{sizes.get(of) ?? of}</span>
      {step && (
        <Text size="label" color="muted">
          <code>{`${scale}.${step.replace("_", ".")}`}</code>
        </Text>
      )}
    </Stack>
  );
};

/** The tokens of one group, with a sample of each. With `valueNow`, one value of each instead of one for each mode or density. */
export function TokenTable({ group, rows, valueNow }: { group: string; rows: Token[]; valueNow?: (t: Token) => string }) {
  const values = valueNow ? (t: Token): [string, string][] => [["Value", valueNow(t)]] : columns;
  const isShown = !["size", "width", "lineHeight", "letterSpacing", "opacity", "zIndex", "duration", "easing", "screen"].includes(group);
  return (
    <Table
      aria-label={titles[group] ?? group}
      rows={rows}
      getKey={(t) => t.name}
      columns={[
        ...(isShown ? [{ id: "sample", title: "Looks like", cell: (t: Token) => <Sample group={group} name={t.name} /> }] : []),
        {
          id: "variable",
          title: group === "screen" ? "Name" : "Variable",
          value: (t) => t.name,
          cell: (t) => (
            <Stack gap="title">
              <code>{t.name}</code>
              {t.purpose && (
                <Text size="label" color="muted" weight="regular">
                  <Words>{t.purpose}</Words>
                </Text>
              )}
            </Stack>
          ),
          isRowHeader: true,
        },
        ...values(tokens[group]![0]!).map(([title], i) => ({
          id: title,
          title,
          value: (t: Token) => sizes.get(values(t)[i]![1]) ?? values(t)[i]![1],
          cell: (t: Token) => <Size of={values(t)[i]![1]} />,
        })),
      ]}
    />
  );
}

export function Tokens({ groups }: { groups: string[] }) {
  const sidesOf = useSides();
  return (
    <Stack gap="section">
      {groups.map((group) => (
        <Section key={group} title={titles[group] ?? group}>
          {tokenNotes?.[group] && (
            <Text>
              <Words>{tokenNotes[group]}</Words>
            </Text>
          )}
          <TokenTable group={group} rows={tokens[group]!.map((t) => ({ ...t, ...sidesOf(t.name) }))} />
        </Section>
      ))}
    </Stack>
  );
}

/** The tokens of single components: what each follows, or its own size. */
export function ComponentTable({ rows, valueNow }: { rows: Token[]; valueNow?: (t: Token) => string }) {
  return (
    <Table
      aria-label="Component tokens"
      rows={rows}
      getKey={(t) => t.name}
      columns={[
        {
          id: "variable",
          title: "Variable",
          value: (t) => t.name,
          cell: (t) => (
            <Stack gap="title">
              <code>{t.name}</code>
              {t.purpose && (
                <Text size="label" color="muted" weight="regular">
                  <Words>{t.purpose}</Words>
                </Text>
              )}
            </Stack>
          ),
          isRowHeader: true,
        },
        {
          id: "value",
          title: "Follows, or its own size",
          value: (t) => t.value,
          cell: (t) =>
            t.compact ? (
              <Stack direction="row" gap="content" align="start">
                {(valueNow ? [valueNow(t)] : [t.compact, t.value!, t.comfortable!]).map((v, i) => (
                  <Size key={i} of={v} />
                ))}
              </Stack>
            ) : (
              <code>{t.value!.slice(4, -1)}</code>
            ),
        },
      ]}
    />
  );
}

/** What to use in place of plain HTML, from the lint rule that asks for it. */
export function HtmlTable({ of }: { of: "elements" | "inputs" }) {
  const rows = Object.entries(native[of]).map(([name, use]) => [of === "inputs" ? `<input type="${name}">` : `<${name}>`, use]);
  return (
    <Table
      aria-label={`In place of ${of}`}
      rows={rows}
      getKey={([html]) => html!}
      columns={[
        { id: "html", title: "HTML", value: ([html]) => html, cell: ([html]) => <code>{html}</code>, isRowHeader: true },
        { id: "use", title: "Component", value: ([, use]) => use, cell: ([, use]) => <Words>{use!.replace(/\b[A-Z][a-zA-Z]+(\.[A-Z]\w+)?/g, "`$&`")}</Words> },
      ]}
    />
  );
}
