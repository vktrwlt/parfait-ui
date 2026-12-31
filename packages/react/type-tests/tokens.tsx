// Each line under "refused" must be a type error, as in architecture.tsx.
import { Badge, Box, Button, Card, Grid, List, Stack, Text } from "@parfait-ui/react";
import { core, createTokens, palette, scale, type Token } from "@parfait-ui/react/tokens";

const { defineTokens, TokenStyles } = createTokens({ prefix: "orders" });
const planner = defineTokens("planner", {
  bg: { night: { light: palette.blue50, dark: palette.blue900 }, day: core.bg.subtle },
  fg: { night: { light: palette.blue700, dark: palette.blue300 } },
  border: { night: { light: palette.blue300, dark: palette.blue700 } },
  size: { row: scale[11], half: scale[0.5], between: core.gap.content },
});

export const allowed = [
  <Box bg={planner.bg.night} color={planner.fg.night} border={planner.border.night} />,
  <Stack bg={planner.bg.day} />,
  <Grid bg={planner.bg.night} />,
  <Card bg={planner.bg.night} border={planner.border.night} />,
  <Text color={planner.fg.night} />,
  <List items={[]} color={planner.fg.night} />,
  <Text color="muted" />,
  <div style={{ background: planner.bg.night, minHeight: planner.size.row, gap: planner.size.between }} />,
  <div style={{ position: "sticky", top: 0, zIndex: core.zIndex.header }} />,
  <div
    style={{
      borderRadius: core.radius.surface,
      boxShadow: core.shadow.md,
      font: core.font.body,
      fontSize: core.fontSize.title,
      fontWeight: core.fontWeight.bold,
      lineHeight: core.lineHeight.text,
      letterSpacing: core.letterSpacing.title,
      maxWidth: core.width.md,
      opacity: core.opacity.disabled,
      transitionDuration: core.duration.state,
      transitionTimingFunction: core.easing.standard,
    }}
  />,
  <TokenStyles of={planner} />,
];
export const fill: Token<"bg"> = planner.bg.night;
createTokens({ prefix: "orders-admin" });

export const refused = [
  // @ts-expect-error a text color isn't a background
  <Box bg={planner.fg.night} />,
  // @ts-expect-error and a background no text color
  <Text color={planner.bg.night} />,
  // @ts-expect-error a raw color
  <Box bg={palette.blue50} />,
  // @ts-expect-error also not in style
  <div style={{ background: palette.blue50 }} />,
  // @ts-expect-error a name that isn't there
  <Box bg={planner.bg.nihgt} />,
  // @ts-expect-error a button means the same in every product
  <Button bg={planner.bg.night} />,
  // @ts-expect-error
  <Badge tone={planner.bg.night} />,
  // @ts-expect-error only what defineTokens gave back
  <TokenStyles of={{}} />,
];

// @ts-expect-error without its dark side
defineTokens("a", { bg: { night: { light: palette.blue50 } } });
// @ts-expect-error a color typed in
defineTokens("a", { bg: { night: { light: "#fff", dark: "#000" } } });
// @ts-expect-error a shade that isn't there
defineTokens("a", { bg: { night: { light: palette.blue55, dark: palette.blue900 } } });
// @ts-expect-error a text color of ours as a fill
defineTokens("a", { bg: { night: core.fg.muted } });
// @ts-expect-error a size typed in
defineTokens("a", { size: { row: "44px" } });
// @ts-expect-error an order as a size
defineTokens("a", { size: { row: core.zIndex.sticky } });
// @ts-expect-error a corner as a size
defineTokens("a", { size: { row: core.radius.control } });
// @ts-expect-error a step, not a purpose
export const corner = core.radius.lg;
// @ts-expect-error only ours stand there
export const over = core.zIndex.dialog;
// @ts-expect-error a group that isn't there
defineTokens("a", { shadow: { card: scale[1] } });
// @ts-expect-error ours
createTokens({ prefix: "parfait" });
// @ts-expect-error ours
createTokens({ prefix: "parfait-orders" });
// @ts-expect-error a capital
createTokens({ prefix: "Orders" });
// @ts-expect-error empty
createTokens({ prefix: "" });
// @ts-expect-error none
createTokens({});
