import { List, Stack, Table } from "@parfait-ui/react";
import { cssName } from "@parfait-ui/tokens";
import { Fragment } from "react";
import type { Contrast, Decision } from "../../../packages/mcp/src/types";
import { ratio } from "../../../scripts/utils/ratio.mjs";
import { useSides } from "./toolbar";
import { contrast, decisions, Prose, Section, Words } from "./words";

const sentence = (texts: string[]) => `${texts.join(". ")}.`;

export function DecisionList({ of, level, here }: { of: Decision[]; level: 2 | 3; here?: string }) {
  return (
    <Stack gap="section">
      {of.map((d) => (
        <Section key={d.id} level={level} title={d.title.replaceAll("`", "")}>
          <Prose>
            <p>
              <Words here={here}>{d.decision}</Words>
            </p>
            <List
              items={[["Why", d.why], ["The price", sentence(d.tradeoffs)], ...d.alternatives.map((a) => ["Not chosen", `${a.option}. ${a.whyNot}.`])].map(
                ([name, words]) => (
                  <Fragment key={words}>
                    <strong>{name}:</strong> <Words here={here}>{words!}</Words>
                  </Fragment>
                ),
              )}
            />
          </Prose>
        </Section>
      ))}
    </Stack>
  );
}

/** How much two colors differ, in the brand of the toolbar. The build measures all brands, and stops when two are too close. */
export function ContrastTable({ of = contrast }: { of?: Contrast[] }) {
  const sidesOf = useSides();
  const measure = (c: Contrast, mode: "light" | "dark") => {
    const [on, over] = [c.on, c.color].map((path) => sidesOf(cssName(...(path.split(".") as [string, string])))![mode]);
    return ratio(on!, over!);
  };
  // Rounded down, so 4.49 never reads as 4.5.
  const mode = (id: "light" | "dark", title: string) => ({
    id,
    title,
    align: "end" as const,
    value: (c: Contrast) => measure(c, id),
    cell: (c: Contrast) => (Math.floor(measure(c, id) * 10) / 10).toFixed(1),
  });
  return (
    <Table
      aria-label="Contrast"
      rows={of}
      getKey={(c) => `${c.color} ${c.on} ${c.for}`}
      columns={[
        { id: "for", title: "Where", value: (c) => c.for, isRowHeader: true },
        {
          id: "colors",
          title: "Colors",
          value: (c) => c.color,
          cell: (c) => (
            <>
              <code>{c.color}</code> on <code>{c.on}</code>
            </>
          ),
        },
        { id: "least", title: "Needs", align: "end", value: (c) => c.least },
        mode("light", "Light"),
        mode("dark", "Dark"),
      ]}
    />
  );
}

export const AllDecisions = () => <DecisionList of={decisions} level={2} />;
