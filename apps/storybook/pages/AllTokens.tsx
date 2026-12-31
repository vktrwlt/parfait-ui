import { Card, Empty, SearchField, Stack, Table, Text } from "@parfait-ui/react";
import { useContext, useState, type ReactNode } from "react";
import primitive from "../../../packages/tokens/src/primitive.tokens.json";
import resolver from "../../../packages/tokens/src/tokens.resolver.json";
import light from "../../../packages/tokens/src/theme/light.tokens.json";
import dark from "../../../packages/tokens/src/theme/dark.tokens.json";
import type { Token } from "../../../packages/mcp/src/types";
import { ComponentTable, Level, sizes, titles, tokens, TokenTable } from "./Tokens";
import { Toolbar, useValue } from "./toolbar";
import { Section } from "./words";

type Palette = Record<string, { $value: { hex: string } }>;
/** The files themselves, so the page follows when one is saved. */
const files = import.meta.glob<{ palette: Palette }>("../../../packages/tokens/src/brand/*.tokens.json", { eager: true, import: "default" });
const colorsOf = ({ palette }: { palette: object }) => Object.fromEntries(Object.entries(palette).filter(([name]) => !name.startsWith("$"))) as Palette;
const { contexts } = resolver.modifiers.brand;
/** The raw colors that each brand has of its own. */
const brands = Object.keys(contexts).map((name) => ({ name, colors: colorsOf(files[`../../../packages/tokens/src/brand/${name}.tokens.json`]!) }));

/** Every "bg.primary" that points at a raw color, by that color. */
function usersIn(file: object) {
  const users = new Map<string, string[]>();
  const look = (value: object, path: string[]) => {
    for (const [key, inside] of Object.entries(value)) {
      if (key === "$value")
        for (const [, color] of JSON.stringify(inside).matchAll(/\{palette\.(\w+)\}/g)) users.set(color!, [...(users.get(color!) ?? []), path.join(".")]);
      else if (!key.startsWith("$") && inside && typeof inside === "object") look(inside, [...path, key]);
    }
  };
  look(file, []);
  return users;
}
const [inLight, inDark] = [usersIn(light), usersIn(dark)];

interface Raw {
  name: string;
  hexes: string[];
  light: string[];
  dark: string[];
}
const { white, ...others } = colorsOf(primitive);
const base: Palette = { white: white!, ...brands[0]!.colors, ...others };
const hues = new Map<string, Raw[]>();
for (const [name, shared] of Object.entries(base)) {
  const hue = name === "white" ? "gray" : name.replace(/\d+$/, "");
  const hexes = brands.map(({ colors }) => (colors[name] ?? shared).$value.hex);
  hues.set(hue, [...(hues.get(hue) ?? []), { name, hexes, light: inLight.get(name) ?? [], dark: inDark.get(name) ?? [] }]);
}
const step = ({ name }: Raw) => Number(/\d+$/.exec(name)?.[0] ?? -1);
for (const list of hues.values()) list.sort((a, b) => step(a) - step(b));

const hueTitles: Record<string, string> = { gray: "Raw white and greys", accent: "Raw brand color" };
const titleOf = (hue: string) => hueTitles[hue] ?? `Raw ${hue}`;

const Swatch = ({ hex }: { hex: string }) => (
  <Stack direction="row" gap="inline" align="baseline">
    <Level>
      <span style={{ display: "block", width: 24, height: 24, borderRadius: 4, border: "1px solid var(--parfait-border-default)", background: hex }} />
    </Level>
    <code>{hex}</code>
  </Stack>
);
const Users = ({ of }: { of: string[] }) =>
  of.length ? (
    <Stack gap="title">
      {of.map((name) => (
        <code key={name}>{name}</code>
      ))}
    </Stack>
  ) : (
    <Text size="label" color="muted">
      None
    </Text>
  );

const useBrandIndex = () => {
  const { brand } = useContext(Toolbar);
  return brands.findIndex(({ name }) => name === brand);
};

function RawColors({ hue, rows }: { hue: string; rows: Raw[] }) {
  const now = useBrandIndex();
  return (
    <Table
      aria-label={titleOf(hue)}
      rows={rows}
      getKey={(c) => c.name}
      columns={[
        { id: "name", title: "Name", value: (c) => c.name, cell: (c) => <code>{c.name}</code>, isRowHeader: true },
        { id: "value", title: "Value", value: (c) => c.hexes[now]!, cell: (c) => <Swatch hex={c.hexes[now]!} /> },
        { id: "light", title: "Used in light", value: (c) => c.light.join(", "), cell: (c) => <Users of={c.light} /> },
        { id: "dark", title: "Used in dark", value: (c) => c.dark.join(", "), cell: (c) => <Users of={c.dark} /> },
      ]}
    />
  );
}

/** Finds `bg.primaryHovered`, `vars.bg.primaryHovered`, `--parfait-bg-primary-hovered` and "primary hovered" alike. */
const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9#%]/g, "");
const finder = (need: string) => {
  const words = need
    .split(/\s+/)
    .map((word) => plain(word.replace(/^(vars\.|var\()/, "")))
    .filter(Boolean);
  return (...texts: (string | undefined)[]) => {
    const all = texts.map((text) => plain(text ?? ""));
    return words.every((word) => all.some((text) => text.includes(word)));
  };
};

const forApps = [
  "bg",
  "fg",
  "border",
  "gap",
  "inset",
  "space",
  "size",
  "width",
  "radius",
  "shadow",
  "opacity",
  "zIndex",
  "fontSize",
  "fontWeight",
  "lineHeight",
  "letterSpacing",
  "font",
  "duration",
  "easing",
  "screen",
];
/** Steps that only the tokens with a purpose point at. */
const isRaw = (group: string, t: Token) => group === "sizing" || (group === "radius" && t.tier === "primitive");

/** Every token there is: those for apps, those for brands, and the raw ones behind them. */
export function AllTokens() {
  const [need, setNeed] = useState("");
  const valueNow = useValue(),
    now = useBrandIndex();
  const isFound = finder(need);
  const shown = (t: Token) => sizes.get(valueNow(t)) ?? valueNow(t);
  const pick = (group: string, raw = false) => tokens[group]!.filter((t) => isRaw(group, t) === raw && isFound(t.name, t.purpose, titles[group], shown(t)));

  const apps = forApps.map((group) => ({ group, rows: pick(group) })).filter(({ rows }) => rows.length);
  const themes = tokens.component!.filter((t) => isFound(t.name, t.purpose, shown(t)));
  const scales = ["sizing", "radius"].map((group) => ({ group, rows: pick(group, true) })).filter(({ rows }) => rows.length);
  const colors = [...hues]
    .map(([hue, all]) => ({
      hue,
      rows: all.filter((c) => isFound(`palette.${c.name}`, `--parfait-raw-${c.name}`, titleOf(hue), c.hexes[now], ...c.light, ...c.dark)),
    }))
    .filter(({ rows }) => rows.length);
  const count = [...apps, ...scales, ...colors].reduce((sum, { rows }) => sum + rows.length, themes.length);

  const part = (title: string, about: ReactNode, content: ReactNode[]) =>
    content.length > 0 && (
      <Section title={title}>
        <Text>{about}</Text>
        <Stack gap="section">{content}</Stack>
      </Section>
    );
  return (
    <Stack gap="section">
      <SearchField
        label="Name, value or purpose"
        value={need}
        onChange={setNeed}
        placeholder="primary hovered"
        description="The name as it is in code or in CSS."
      />
      <Text role="status" size="label" color="muted">
        {count ? `${count} ${count === 1 ? "token" : "tokens"}` : "Nothing found"}
      </Text>
      {count === 0 && (
        <Card>
          <Empty title="No token has that">
            Try one word, such as "border", or empty the box to see all of them. Values are looked up in the theme, brand and density of the toolbar.
          </Empty>
        </Card>
      )}
      {part(
        "For apps",
        "Use these in your own CSS and layouts. The values and samples are those of the theme, brand and density in the toolbar.",
        apps.map(({ group, rows }) => (
          <Section key={group} title={titles[group] ?? group} level={3}>
            <TokenTable group={group} rows={rows} valueNow={valueNow} />
          </Section>
        )),
      )}
      {part(
        "For brands",
        "One of these changes one component alone. Each follows the token beside it until a brand sets it.",
        themes.length ? [<ComponentTable key="component" rows={themes} valueNow={valueNow} />] : [],
      )}
      {part(
        "Internal",
        <>
          The tokens above point at these. Only someone who makes a brand needs them, and an app that adds tokens of its own. Each raw color is in the CSS, as{" "}
          <code>--parfait-raw</code> and its name, so a brand can swap it.
        </>,
        [
          ...colors.map(({ hue, rows }) => (
            <Section key={hue} title={titleOf(hue)} level={3}>
              <RawColors hue={hue} rows={rows} />
            </Section>
          )),
          ...scales.map(({ group, rows }) => (
            <Section key={group} title={group === "radius" ? "Raw corners" : titles[group]!} level={3}>
              <TokenTable group={group} rows={rows} valueNow={valueNow} />
            </Section>
          )),
        ],
      )}
    </Stack>
  );
}
