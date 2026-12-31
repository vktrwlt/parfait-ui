import { Box, Card, List, Text } from "@parfait-ui/react";
import { core, createTokens, palette, scale } from "@parfait-ui/react/tokens";
import { tokens } from "@parfait-ui/tokens";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, test } from "vitest";

const { defineTokens, TokenStyles } = createTokens({ prefix: "orders" });
const planner = defineTokens("shiftPlanner", {
  bg: { nightShift: { light: palette.blue50, dark: palette.blue900 }, dayShift: core.bg.subtle },
  fg: { nightShift: { light: palette.blue700, dark: palette.blue300 } },
  border: { nightShift: core.border.strong },
  size: { row: scale[11], small: scale[1.5], between: core.gap.content },
});
const night = "light-dark(var(--parfait-raw-blue50), var(--parfait-raw-blue900))";

describe("core", () => {
  test("has every purpose of the system, and no steps or parts of our components", () => {
    const { space, sizing, radius, zIndex, ...purposes } = tokens;
    expect(Object.keys(core).sort()).toEqual([...Object.keys(purposes), "radius", "zIndex"].sort());
    for (const group of Object.keys(purposes) as (keyof typeof purposes)[]) expect(Object.keys(core[group]), group).toEqual(Object.keys(purposes[group]));
    expect(Object.keys(core.radius)).toEqual(Object.keys(radius).filter((name) => !["sm", "md", "lg", "full"].includes(name)));
    expect(Object.keys(core.zIndex)).toEqual(Object.keys(zIndex).filter((name) => !["dialog", "toast"].includes(name)));
  });

  test("gives CSS that works by itself", () => {
    expect(core.shadow.md).toBe("var(--parfait-shadow-md)");
    expect(core.letterSpacing.title).toBe("calc(var(--parfait-letter-spacing-title) * 1em)");
  });
});

describe("defineTokens", () => {
  test("gives CSS that works by itself, in both modes", () => {
    expect(planner.bg).toEqual({ nightShift: night, dayShift: "var(--parfait-bg-subtle)" });
    expect(planner.size).toEqual({ row: "var(--parfait-sizing-11)", small: "var(--parfait-space-1_5)", between: "var(--parfait-gap-content)" });
  });

  test("has no other names on it than the ones you gave", () => {
    expect(Object.keys(planner)).toEqual(["bg", "fg", "border", "size"]);
  });

  test("refuses names that would do nothing in CSS, and ours", () => {
    for (const prefix of ["Orders", "", "parfait", "parfait-orders", "my app", "2go", "orders-"])
      expect(() => createTokens({ prefix: prefix as never }), prefix).toThrow(/can't be the name of a token/);
    expect(() => defineTokens("shift planner", {})).toThrow(/shiftPlanner/);
    expect(() => defineTokens("planner", { bg: { "night-shift": core.bg.subtle } })).toThrow(/nightShift/);
  });
});

describe("TokenStyles", () => {
  test("starts every name with the app and the pattern", () => {
    const html = renderToString(<TokenStyles of={planner} />);
    expect(html).toContain(`--orders-shift-planner-bg-night-shift:${night}`);
    expect(html.match(/--[\w-]+(?=:)/g)!.every((name) => name.startsWith("--orders-shift-planner-"))).toBe(true);
  });

  test("is in the page once, however often a pattern is there", () => {
    render(
      <>
        <TokenStyles of={planner} />
        <TokenStyles of={planner} />
      </>,
    );
    expect([...document.head.querySelectorAll("style")].filter((style) => style.textContent!.includes(night))).toHaveLength(1);
  });

  test("after a change, the new one is there too, and comes last", () => {
    const changed = defineTokens("shiftPlanner", { bg: { nightShift: core.bg.subtle } });
    render(
      <>
        <TokenStyles of={planner} />
        <TokenStyles of={changed} />
      </>,
    );
    const all = [...document.head.querySelectorAll("style")].filter((style) => style.textContent!.includes("--orders-shift-planner-"));
    expect(all.at(-1)!.textContent).toContain("night-shift:var(--parfait-bg-subtle)");
  });

  test("says so when it gets something else", () => {
    expect(() => renderToString(<TokenStyles of={{} as never} />)).toThrow(/defineTokens/);
  });
});

describe("components that take one", () => {
  const styleOf = (element: HTMLElement) => element.getAttribute("style") ?? "";

  test("Text and List as color, next to a class for the rest", () => {
    render(
      <>
        <Text color={planner.fg.nightShift} size="label">
          Night
        </Text>
        <List color={planner.fg.nightShift} items={["One"]} />
        <Text color="muted">Ours</Text>
      </>,
    );
    for (const element of [screen.getByText("Night"), screen.getByRole("list")]) expect(styleOf(element)).toContain("--parfait-raw-blue700");
    expect(styleOf(screen.getByText("Ours"))).toBe("");
  });

  test("Box and Card as a background and a border, and leave your own style alone", () => {
    render(
      <>
        <Box data-testid="box" bg={planner.bg.nightShift} border="strong" padding={4} style={{ width: 10 }} />
        <Card data-testid="card" border={planner.border.nightShift} />
      </>,
    );
    const [box, card] = [screen.getByTestId("box"), screen.getByTestId("card")];
    expect(styleOf(box)).toMatch(/width: 10px/);
    expect(styleOf(box)).toContain("--parfait-raw-blue50");
    // Ours is still a class.
    expect(styleOf(box)).not.toContain("border");
    expect(styleOf(card)).toContain("var(--parfait-border-strong)");
  });
});
