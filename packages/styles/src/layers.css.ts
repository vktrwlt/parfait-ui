import { createVar, globalLayer } from "@vanilla-extract/css";

// Order matters: later layers win, and an app's own unlayered CSS beats them all.
globalLayer("parfait");
export const theme = globalLayer({ parent: "parfait" }, "theme");
export const base = globalLayer({ parent: "parfait" }, "base");
export const components = globalLayer({ parent: "parfait" }, "components");
/** Props such as `padding` on Box, which must win over a component's own look. */
export const utilities = globalLayer({ parent: "parfait" }, "utilities");
/** Props for a state, such as `_hover` on Box, which must win over how it looks at rest. */
export const states = globalLayer({ parent: "parfait" }, "states");

/** The fill of a badge or an avatar on a tint. Not set anywhere else, so there they have their own. */
export const fillOnTint = createVar();
