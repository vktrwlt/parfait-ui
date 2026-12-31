import { screens } from "@parfait-ui/tokens";

const from = (width: number) => `(min-width: ${width}px)`;
/** Media queries for each screen width in the token files, from that width up. */
export const media = { sm: from(screens.sm), md: from(screens.md), lg: from(screens.lg) };
/** Only on a phone, for the rare thing that is undone from `sm` up. */
export const onPhone = `not all and ${media.sm}`;
