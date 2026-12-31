import { Stack, Table, Text } from "@parfait-ui/react";
import { vars } from "@parfait-ui/tokens";
import { ladders, type Steps } from "./ladders";
import { Words } from "./words";

/** "bg.selected" to the variable behind it. */
const valueOf = (token: string) => token.split(".").reduce<unknown>((all, part) => (all as Record<string, unknown>)[part], vars) as string;

/** One step, drawn as what it colors. */
function Step({ token, of }: { token: string; of: keyof typeof ladders }) {
  if (!token)
    return (
      <Text size="label" color="muted">
        None
      </Text>
    );
  const color = valueOf(token);
  const box = {
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    width: 48,
    height: 28,
    borderRadius: "var(--parfait-radius-item)",
    border: "1px solid var(--parfait-border-default)",
  } as const;
  return (
    <Stack gap="title">
      {of === "words" ? (
        <span style={{ color, fontWeight: 600 }}>Words</span>
      ) : (
        <span style={of === "fills" ? { ...box, background: color } : { ...box, borderColor: color }} />
      )}
      {/* A long name may continue on the next line after its point. */}
      <code>
        {token.split(".")[0]}.<wbr />
        {token.split(".")[1]}
      </code>
    </Stack>
  );
}

/** What each kind of thing takes at rest, under the pointer and pressed. */
export function Ladder({ of }: { of: keyof typeof ladders }) {
  const step = (id: "rest" | "hovered" | "pressed", title: string) => ({
    id,
    title,
    value: (s: Steps) => s[id],
    cell: (s: Steps) => <Step token={s[id]} of={of} />,
  });
  return (
    <Table
      aria-label={{ fills: "Fills", words: "Words", edges: "Edges" }[of]}
      rows={ladders[of]}
      getKey={(s) => s.what}
      columns={[
        {
          id: "what",
          title: "What",
          value: (s) => s.what,
          cell: (s) => (
            <Stack gap="title">
              {s.what}
              <Text size="label" color="muted" weight="regular">
                <Words>{s.where}</Words>
              </Text>
            </Stack>
          ),
          isRowHeader: true,
        },
        step("rest", "Rest"),
        step("hovered", "Hovered"),
        step("pressed", "Pressed"),
      ]}
    />
  );
}
