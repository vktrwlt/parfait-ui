/** What a state prop may change: only what takes no room, or everything around the box would move. */
export const stateProperties = { bg: "backgroundColor", color: "color", border: "borderColor", shadow: "boxShadow" } as const;
export type StateProperty = keyof typeof stateProperties;

// Names that can be worked out, so an app doesn't load a list of all classes to use one.
/** The class of one state and what it changes. "_rest" is no state: it is for a color of the app's own, which has no class. */
export const stateClass = (state: string, part: StateProperty | "fill" | "tint") => `parfait-on${state}-${part}`;
/** The variable that class reads. The prop fills it in, so it takes any token. */
export const stateVar = (state: string, property: StateProperty) => `--parfait-on${state}-${property}`;
